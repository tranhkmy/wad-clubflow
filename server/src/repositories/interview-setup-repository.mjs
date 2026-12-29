import { lockCampaign } from '../db/campaign-lock.mjs';
import { schemaIdentifier } from '../db/namespace.mjs';
import { HttpError } from '../shared/errors.mjs';
import { prepareSetup } from '../validators/interview-setup.mjs';

// Caller supplies either the shared database or the surrounding transaction.
export async function readCampaignSlots(dbClient, { schemaName, campaignId }) {
  const db = schemaIdentifier(schemaName);
  const { rows } = await dbClient.query(
    `
    SELECT id,
           to_char(starts_at AT TIME ZONE 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') || '+07:00' AS "startsAt",
           to_char(ends_at AT TIME ZONE 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') || '+07:00' AS "endsAt"
      FROM ${db}.slots WHERE campaign_id = $1 ORDER BY starts_at, id`,
    [campaignId],
  );
  return rows;
}

const notFound = () => new HttpError(404, 'NOT_FOUND', 'Campaign not found.');
const locked = () =>
  new HttpError(409, 'CAMPAIGN_LOCKED', 'This campaign is read-only after schedule confirmation.');
const conflict = (field) =>
  new HttpError(
    409,
    'CONFLICT',
    'This setup change would invalidate existing application availability or schedule references.',
    {
      [field]:
        'This change would remove slots already selected by applicants or used by the schedule.',
    },
  );

export function createSetupRepository(database, { schemaName }) {
  const db = schemaIdentifier(schemaName);
  const rows = async (tx, text, values) => (await tx.query(text, values)).rows;
  const withSnapshot = (work) =>
    database.transaction(async (tx) => {
      await tx.query('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY');
      return work(tx);
    });

  async function findCampaign(tx, campaignId, userId, publishedOnly) {
    return (
      await rows(
        tx,
        `SELECT c.id, c.club_id FROM ${db}.campaigns c
      JOIN ${db}.users u ON u.club_id = c.club_id AND u.id = $2
      WHERE c.id = $1 AND (NOT $3::boolean OR (c.archived_at IS NULL AND c.status = 'published'))`,
        [campaignId, userId, publishedOnly],
      )
    )[0];
  }

  async function readSetup(tx, campaign) {
    const { id, club_id } = campaign;
    const [settings] = await rows(
      tx,
      `SELECT to_char(i.interview_date, 'YYYY-MM-DD') AS "interviewDate",
      to_char(i.window_start, 'HH24:MI') AS "windowStart", to_char(i.window_end, 'HH24:MI') AS "windowEnd",
      i.slot_duration_minutes AS "slotDurationMinutes", COALESCE(s.state = 'confirmed', false) AS "readOnly"
      FROM ${db}.campaigns c LEFT JOIN ${db}.interview_setups i ON i.campaign_id = c.id
      LEFT JOIN ${db}.schedules s ON s.campaign_id = c.id WHERE c.id = $1`,
      [id],
    );
    const interviewers = await rows(
      tx,
      `SELECT u.id, u.name,
      ARRAY(SELECT p.position_id FROM ${db}.interviewer_positions p
            WHERE p.campaign_id = $1 AND p.interviewer_id = u.id ORDER BY p.position_id) AS "positionIds",
      ARRAY(SELECT a.slot_id FROM ${db}.interviewer_availability a JOIN ${db}.slots s
            ON (s.campaign_id, s.id) = (a.campaign_id, a.slot_id)
            WHERE a.campaign_id = $1 AND a.interviewer_id = u.id ORDER BY s.starts_at, s.id) AS "availabilitySlotIds"
      FROM ${db}.users u WHERE u.club_id = $2 AND u.role = 'interviewer' ORDER BY u.id DESC`,
      [id, club_id],
    );
    const availableRooms = await rows(
      tx,
      `SELECT r.id, r.name,
      ARRAY(SELECT a.slot_id FROM ${db}.room_availability a JOIN ${db}.slots s
            ON (s.campaign_id, s.id) = (a.campaign_id, a.slot_id)
            WHERE a.campaign_id = $1 AND a.room_id = r.id ORDER BY s.starts_at, s.id) AS "availabilitySlotIds"
      FROM ${db}.rooms r WHERE r.club_id = $2 ORDER BY r.id`,
      [id, club_id],
    );
    const selected = await rows(
      tx,
      `SELECT room_id FROM ${db}.selected_rooms WHERE campaign_id = $1 ORDER BY room_id`,
      [id],
    );
    return {
      campaignId: id,
      ...settings,
      interviewers,
      availableRooms,
      selectedRoomIds: selected.map(({ room_id }) => room_id),
      slots: await readCampaignSlots(tx, { schemaName, campaignId: id }),
    };
  }

  async function requireUnreferenced(tx, campaignId, obsolete, prior, next) {
    if (!obsolete.length) return;
    const [ref] = await rows(
      tx,
      `SELECT EXISTS (
      SELECT 1 FROM ${db}.application_availability WHERE campaign_id = $1 AND slot_id = ANY($2::text[])
      UNION ALL SELECT 1 FROM ${db}.schedule_assignments WHERE campaign_id = $1 AND slot_id = ANY($2::text[])
    ) AS used`,
      [campaignId, obsolete],
    );
    if (ref.used) {
      const field =
        ['windowStart', 'windowEnd', 'interviewDate', 'slotDurationMinutes'].find(
          (key) => prior[key] !== next[key],
        ) ?? 'windowStart';
      throw conflict(field);
    }
  }

  // This owns just placement invalidation for a setup save. Schedule diagnostics
  // and the canonical schedule GET belong to the scheduling feature.
  async function invalidateDraftPlacements(tx, campaignId, next) {
    const assignments = new Map(
      next.interviewerAssignments.map((item) => [item.interviewerId, item]),
    );
    const selected = new Set(next.selectedRoomIds);
    const placements = await rows(
      tx,
      `SELECT a.application_id, a.interviewer_id, a.room_id, a.slot_id, app.position_id
      FROM ${db}.schedule_assignments a JOIN ${db}.schedules s ON s.campaign_id = a.campaign_id
      JOIN ${db}.applications app ON (app.campaign_id, app.id) = (a.campaign_id, a.application_id)
      WHERE a.campaign_id = $1 AND s.state = 'draft' AND a.slot_id IS NOT NULL`,
      [campaignId],
    );
    const invalid = placements
      .filter(({ interviewer_id, room_id, slot_id, position_id }) => {
        const interviewer = assignments.get(interviewer_id);
        return (
          !selected.has(room_id) ||
          !interviewer?.positionIds.includes(position_id) ||
          !interviewer.availabilitySlotIds.includes(slot_id)
        );
      })
      .map(({ application_id }) => application_id);
    if (invalid.length) {
      await tx.query(
        `UPDATE ${db}.schedule_assignments SET interviewer_id = NULL, room_id = NULL, slot_id = NULL,
        reason = $3 WHERE campaign_id = $1 AND application_id = ANY($2::text[])`,
        [campaignId, invalid, 'Interview setup no longer allows this placement.'],
      );
    }
  }

  async function save(tx, campaign, prior, next) {
    const { id, club_id } = campaign;
    const nextById = new Map(next.slots.map((slot) => [slot.id, slot]));
    const same = prior.slots.filter((slot) => {
      const candidate = nextById.get(slot.id);
      return candidate?.startsAt === slot.startsAt && candidate?.endsAt === slot.endsAt;
    });
    const sameIds = new Set(same.map((slot) => slot.id));
    const obsolete = prior.slots.map((slot) => slot.id).filter((slotId) => !sameIds.has(slotId));
    const added = next.slots.filter((slot) => !sameIds.has(slot.id));
    await requireUnreferenced(tx, id, obsolete, prior, next);
    await invalidateDraftPlacements(tx, id, next);

    await tx.query(
      `INSERT INTO ${db}.interview_setups (campaign_id, interview_date, window_start, window_end, slot_duration_minutes)
      VALUES ($1,$2,$3,$4,$5) ON CONFLICT (campaign_id) DO UPDATE SET interview_date = EXCLUDED.interview_date,
      window_start = EXCLUDED.window_start, window_end = EXCLUDED.window_end, slot_duration_minutes = EXCLUDED.slot_duration_minutes`,
      [id, next.interviewDate, next.windowStart, next.windowEnd, next.slotDurationMinutes],
    );
    await tx.query(`DELETE FROM ${db}.interviewer_availability WHERE campaign_id = $1`, [id]);
    await tx.query(`DELETE FROM ${db}.interviewer_positions WHERE campaign_id = $1`, [id]);
    if (obsolete.length) {
      await tx.query(
        `DELETE FROM ${db}.room_availability WHERE campaign_id = $1 AND slot_id = ANY($2::text[])`,
        [id, obsolete],
      );
      await tx.query(`DELETE FROM ${db}.slots WHERE campaign_id = $1 AND id = ANY($2::text[])`, [
        id,
        obsolete,
      ]);
    }
    if (added.length) {
      const addedIds = added.map((slot) => slot.id);
      await tx.query(
        `INSERT INTO ${db}.slots (campaign_id, id, starts_at, ends_at)
        SELECT $1, id, starts_at, ends_at FROM unnest($2::text[], $3::timestamptz[], $4::timestamptz[]) AS x(id, starts_at, ends_at)`,
        [id, addedIds, added.map((slot) => slot.startsAt), added.map((slot) => slot.endsAt)],
      );
      await tx.query(
        `INSERT INTO ${db}.room_availability (campaign_id, club_id, room_id, slot_id)
        SELECT $1, $2, r.id, x.slot_id FROM ${db}.rooms r CROSS JOIN unnest($3::text[]) AS x(slot_id) WHERE r.club_id = $2`,
        [id, club_id, addedIds],
      );
    }
    await tx.query(
      `DELETE FROM ${db}.selected_rooms WHERE campaign_id = $1 AND NOT (room_id = ANY($2::text[]))`,
      [id, next.selectedRoomIds],
    );
    await tx.query(
      `INSERT INTO ${db}.selected_rooms (campaign_id, club_id, room_id)
      SELECT $1, $2, x.id FROM unnest($3::text[]) AS x(id) ON CONFLICT (campaign_id, room_id) DO NOTHING`,
      [id, club_id, next.selectedRoomIds],
    );
    for (const { interviewerId, positionIds, availabilitySlotIds } of next.interviewerAssignments) {
      await tx.query(
        `INSERT INTO ${db}.interviewer_positions (campaign_id, club_id, interviewer_id, position_id)
        SELECT $1, $2, $3, x.id FROM unnest($4::text[]) AS x(id)`,
        [id, club_id, interviewerId, positionIds],
      );
      await tx.query(
        `INSERT INTO ${db}.interviewer_availability (campaign_id, club_id, interviewer_id, slot_id)
        SELECT $1, $2, $3, x.id FROM unnest($4::text[]) AS x(id)`,
        [id, club_id, interviewerId, availabilitySlotIds],
      );
    }
    return readSetup(tx, campaign);
  }

  return {
    getSetup: (campaignId, userId) =>
      withSnapshot(async (tx) => {
        const campaign = await findCampaign(tx, campaignId, userId, false);
        if (!campaign) throw notFound();
        return readSetup(tx, campaign);
      }),
    getPublishedSlots: (campaignId, userId) =>
      withSnapshot(async (tx) => {
        if (!(await findCampaign(tx, campaignId, userId, true))) throw notFound();
        return readCampaignSlots(tx, { schemaName, campaignId });
      }),
    saveSetup: (campaignId, userId, body) =>
      database.transaction(async (tx) => {
        const campaign = await lockCampaign(tx, { schemaName, campaignId, userId });
        if (!campaign) throw notFound();
        const prior = await readSetup(tx, campaign);
        if (prior.readOnly) throw locked();
        const positions = await rows(tx, `SELECT id FROM ${db}.positions WHERE campaign_id = $1`, [
          campaignId,
        ]);
        const next = prepareSetup(body, {
          closesOn: campaign.closes_on,
          roomIds: new Set(prior.availableRooms.map(({ id }) => id)),
          interviewerIds: new Set(prior.interviewers.map(({ id }) => id)),
          positionIds: new Set(positions.map(({ id }) => id)),
        });
        return save(tx, campaign, prior, next);
      }),
  };
}
