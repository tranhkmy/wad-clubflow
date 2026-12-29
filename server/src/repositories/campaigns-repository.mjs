import { randomUUID } from 'node:crypto';
import { schemaIdentifier } from '../db/namespace.mjs';
import { HttpError, validationError } from '../shared/errors.mjs';
import { validateDraft } from '../validators/campaigns.mjs';

// Contract workflow timestamps use the club's +07:00 timezone; JWT time is separate.
const timestamp = (value) =>
  value === null
    ? null
    : new Date(new Date(value).getTime() + 7 * 3600000).toISOString().slice(0, 19) + '+07:00';
const missing = () => new HttpError(404, 'NOT_FOUND', 'Campaign not found.');
export function createCampaignRepository(database, { config, schemaName = 'clubflow' }) {
  const ns = schemaIdentifier(schemaName);
  // Only internal, literal table names are interpolated. All request values are bound.
  const table = (name) => ns + '.' + name;
  async function campaign(tx, id, current = false) {
    const rows = await tx.query(
      'SELECT * FROM ' + table('campaigns') + ' WHERE ' + (current ? 'is_current=true' : 'id=$1'),
      current ? [] : [id],
    );
    return rows.rows[0];
  }
  async function projection(tx, c) {
    const club = (
      await tx.query('SELECT id,name FROM ' + table('clubs') + ' WHERE id=$1', [c.club_id])
    ).rows[0];
    if (c.archived_club_name != null) club.name = c.archived_club_name;
    const departments = (
      await tx.query(
        'SELECT id,name FROM ' +
          table('departments') +
          ' WHERE campaign_id=$1 ORDER BY display_order,id',
        [c.id],
      )
    ).rows;
    const positions = (
      await tx.query(
        'SELECT id,department_id,title,quota,description,requirements FROM ' +
          table('positions') +
          ' WHERE campaign_id=$1 ORDER BY display_order,id',
        [c.id],
      )
    ).rows;
    for (const d of departments)
      d.positions = positions
        .filter((p) => p.department_id === d.id)
        .map(({ department_id, ...p }) => p);
    const clock = (
      await tx.query(
        'SELECT current_at FROM ' + table('workflow_state') + ' WHERE campaign_id=$1',
        [c.id],
      )
    ).rows[0];
    const schedule = (
      await tx.query('SELECT state FROM ' + table('schedules') + ' WHERE campaign_id=$1', [c.id])
    ).rows[0];
    const now = clock?.current_at ?? config.appToday;
    return {
      campaign: {
        id: c.id,
        ...(c.cancelled ? { cancelled: true } : {}),
        name: c.name,
        hostClub: club,
        description: c.description,
        opensAt: timestamp(c.opens_at),
        closesAt: timestamp(c.closes_at),
        instructions: c.instructions,
        status: c.status,
        acceptingApplications:
          c.is_current &&
          c.status === 'published' &&
          c.opens_at !== null &&
          new Date(c.opens_at) <= new Date(now) &&
          !c.applications_closed &&
          !schedule,
        scheduleConfirmed: schedule?.state === 'confirmed',
        departments,
      },
      serverTime: timestamp(now),
    };
  }
  async function lock(tx) {
    // Serializes creation as well as mutations; row lock also coordinates domain writers.
    await tx.query('SELECT pg_advisory_xact_lock(hashtext($1))', ['clubflow-campaign:' + ns]);
    await tx.query('SELECT id FROM ' + table('campaigns') + ' WHERE is_current FOR UPDATE');
  }
  async function unlocked(tx, id) {
    const s = (
      await tx.query('SELECT state FROM ' + table('schedules') + ' WHERE campaign_id=$1', [id])
    ).rows[0];
    if (s?.state === 'confirmed')
      throw new HttpError(
        409,
        'CAMPAIGN_LOCKED',
        'This campaign is read-only after schedule confirmation.',
      );
  }
  // Repeatable snapshots avoid mixing pre/post-save nested collections on reads.
  async function readSnapshot(work) {
    return database.transaction(async (tx) => {
      await tx.query('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY');
      return work(tx);
    });
  }
  async function readCurrent(executive) {
    return readSnapshot(async (tx) => {
      const c = await campaign(tx, null, true);
      if (!c || (!executive && c.status !== 'published')) throw missing();
      return projection(tx, c);
    });
  }
  async function read(id) {
    return readSnapshot(async (tx) => {
      const c = await campaign(tx, id);
      if (!c) throw missing();
      return projection(tx, c);
    });
  }
  async function createDraft(tx, clubId, previousPublication = null) {
    const c = (
      await tx.query(
        'INSERT INTO ' +
          table('campaigns') +
          ' (id,club_id,is_current) VALUES ($1,$2,true) RETURNING *',
        ['CF-' + randomUUID(), clubId],
      )
    ).rows[0];
    await tx.query(
      'INSERT INTO ' +
        table('workflow_state') +
        ' (campaign_id,current_at) VALUES ($1,GREATEST($2::timestamptz,$3::timestamptz))',
      [c.id, config.appToday, previousPublication],
    );
    return c;
  }

  async function history(userId) {
    const { rows } = await database.query(
      `SELECT c.id,c.name,c.cancelled,c.archived_club_name AS "clubName",c.archived_at AS "archivedAt",
 p.published_at AS "publishedAt", count(a.id)::int AS "applicationCount",
 (count(*) FILTER (WHERE p.published_at IS NOT NULL AND d.decision='pass'))::int AS "passCount"
 FROM ${ns}.campaigns c
 JOIN ${ns}.users u ON u.club_id=c.club_id AND u.id=$1
 LEFT JOIN ${ns}.result_publications p ON p.campaign_id=c.id
 LEFT JOIN ${ns}.applications a ON a.campaign_id=c.id
 LEFT JOIN ${ns}.result_decisions d ON d.application_id=a.id
 WHERE c.archived_at IS NOT NULL
 GROUP BY c.id,p.published_at ORDER BY c.archived_at DESC,c.id`,
      [userId],
    );
    return rows;
  }
  async function create(userId) {
    return database.transaction(async (tx) => {
      await lock(tx);
      if (await campaign(tx, null, true))
        throw new HttpError(
          409,
          'CAMPAIGN_EXISTS',
          'Close the current campaign before creating another.',
        );
      const {
        rows: [club],
      } = await tx.query(
        `SELECT u.club_id, max(p.published_at) AS last_publication
        FROM ${ns}.users u LEFT JOIN ${ns}.campaigns c ON c.club_id=u.club_id
        LEFT JOIN ${ns}.result_publications p ON p.campaign_id=c.id
        WHERE u.id=$1 GROUP BY u.club_id`,
        [userId],
      );
      if (!club) throw missing();
      return projection(tx, await createDraft(tx, club.club_id, club.last_publication));
    });
  }
  async function archive(id, userId, { startNext = true, cancel = false } = {}) {
    if (id.includes('\0')) throw missing();
    return database.transaction(async (tx) => {
      await lock(tx);
      const {
        rows: [record],
      } = await tx.query(
        `SELECT c.club_id,c.is_current,club.name,s.state,p.published_at
 FROM ${ns}.campaigns c JOIN ${ns}.clubs club ON club.id=c.club_id
 JOIN ${ns}.users u ON u.club_id=c.club_id AND u.id=$2
 LEFT JOIN ${ns}.schedules s ON s.campaign_id=c.id
 LEFT JOIN ${ns}.result_publications p ON p.campaign_id=c.id
 WHERE c.id=$1`,
        [id, userId],
      );
      if (!record) throw missing();
      if (!record.is_current) throw changed();
      if (cancel && record.published_at)
        throw new HttpError(
          409,
          'RESULTS_PUBLISHED',
          'Results are published. Archive this campaign instead.',
        );
      if (!cancel && (record.state !== 'confirmed' || !record.published_at))
        throw new HttpError(
          409,
          'CAMPAIGN_INCOMPLETE',
          'Publish results before starting another campaign.',
        );
      await tx.query(
        `UPDATE ${ns}.campaigns SET is_current=false,applications_closed=true,cancelled=$3,archived_at=now(),archived_club_name=$2 WHERE id=$1`,
        [id, record.name, cancel],
      );
      if (cancel) return { cancelledCampaignId: id };
      if (!startNext) return { archivedCampaignId: id };
      return projection(tx, await createDraft(tx, record.club_id, record.published_at));
    });
  }
  function changed() {
    return new HttpError(
      409,
      'CAMPAIGN_CHANGED',
      'The current campaign has changed. Reload before continuing.',
    );
  }
  async function save(input, expectedId) {
    return database.transaction(async (tx) => {
      await lock(tx);
      let c = await campaign(tx, null, true);
      if (expectedId !== undefined && c?.id !== expectedId) throw changed();
      const created = !c;
      if (c) await unlocked(tx, c.id);
      const club = (
        await tx.query('SELECT id FROM ' + table('clubs') + ' WHERE id=$1', [input.hostClubId])
      ).rows[0];
      if (!club || (c && c.club_id !== club.id))
        throw validationError({ hostClubId: 'Select the existing campaign club.' });
      const fields = Object.create(null);
      const oldD = c
        ? (
            await tx.query('SELECT id FROM ' + table('departments') + ' WHERE campaign_id=$1', [
              c.id,
            ])
          ).rows
        : [];
      const oldP = c
        ? (
            await tx.query(
              'SELECT id,department_id FROM ' + table('positions') + ' WHERE campaign_id=$1',
              [c.id],
            )
          ).rows
        : [];
      const desiredD = new Set(),
        desiredP = new Set();
      input.departments.forEach((d, i) => {
        if (d.id !== null && !oldD.some((row) => row.id === d.id))
          fields['departments.' + i + '.id'] = 'Select a department in this campaign.';
        desiredD.add(d.id);
        d.positions.forEach((p, j) => {
          if (p.id !== null && !oldP.some((row) => row.id === p.id && row.department_id === d.id))
            fields['departments.' + i + '.positions.' + j + '.id'] =
              'Select a position in this department.';
          desiredP.add(p.id);
        });
      });
      const removedP = oldP.filter((p) => !desiredP.has(p.id)).map((p) => p.id);
      if (removedP.length) {
        const refs = await tx.query(
          'SELECT position_id FROM ' +
            table('applications') +
            ' WHERE campaign_id=$1 AND position_id=ANY($2::text[]) UNION SELECT position_id FROM ' +
            table('interviewer_positions') +
            ' WHERE campaign_id=$1 AND position_id=ANY($2::text[])',
          [c.id, removedP],
        );
        if (refs.rows.length)
          fields.departments = 'Retain positions referenced by applications or interview setup.';
      }
      if (Object.keys(fields).length) throw validationError(fields);
      if (Object.hasOwn(input, 'hostClubName')) {
        await tx.query('UPDATE ' + table('clubs') + ' SET name=$1 WHERE id=$2', [
          input.hostClubName.trim(),
          club.id,
        ]);
      }
      if (!c) c = await createDraft(tx, club.id);
      await tx.query(
        'DELETE FROM ' + table('positions') + ' WHERE campaign_id=$1 AND id=ANY($2::text[])',
        [c.id, removedP],
      );
      await tx.query(
        'DELETE FROM ' + table('departments') + ' WHERE campaign_id=$1 AND id=ANY($2::text[])',
        [c.id, oldD.filter((d) => !desiredD.has(d.id)).map((d) => d.id)],
      );
      for (const [i, d] of input.departments.entries()) {
        const did = d.id ?? 'dept-' + randomUUID();
        await tx.query(
          'INSERT INTO ' +
            table('departments') +
            ' (id,campaign_id,name,display_order) VALUES ($1,$2,$3,$4) ON CONFLICT (id) DO UPDATE SET name=EXCLUDED.name,display_order=EXCLUDED.display_order',
          [did, c.id, d.name, i],
        );
        for (const [j, p] of d.positions.entries()) {
          await tx.query(
            'INSERT INTO ' +
              table('positions') +
              ' (id,campaign_id,department_id,title,quota,description,requirements,display_order) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO UPDATE SET title=EXCLUDED.title,quota=EXCLUDED.quota,description=EXCLUDED.description,requirements=EXCLUDED.requirements,display_order=EXCLUDED.display_order',
            [
              p.id ?? 'pos-' + randomUUID(),
              c.id,
              did,
              p.title,
              p.quota,
              p.description,
              p.requirements,
              j,
            ],
          );
        }
      }
      c = (
        await tx.query(
          'UPDATE ' +
            table('campaigns') +
            " SET name=$1,description=$2,instructions=$3,opens_at=$4,closes_at=$5,status='draft' WHERE id=$6 RETURNING *",
          [input.name, input.description, input.instructions, input.opensAt, input.closesAt, c.id],
        )
      ).rows[0];
      return { created, value: await projection(tx, c) };
    });
  }
  async function publish(id) {
    return database.transaction(async (tx) => {
      await lock(tx);
      const c = await campaign(tx, id);
      if (!c) throw missing();
      await tx.query('SELECT id FROM ' + table('campaigns') + ' WHERE id=$1 FOR UPDATE', [id]);
      if (c.cancelled) throw changed();
      await unlocked(tx, id);
      const { campaign: view } = await projection(tx, c);
      validateDraft(
        {
          hostClubId: view.hostClub.id,
          name: view.name,
          description: view.description,
          instructions: view.instructions,
          opensAt: view.opensAt,
          closesAt: view.closesAt,
          departments: view.departments,
        },
        {},
        true,
      );
      c.status = 'published';
      await tx.query('UPDATE ' + table('campaigns') + ' SET status=$1 WHERE id=$2', [
        'published',
        id,
      ]);
      return projection(tx, c);
    });
  }
  return { readCurrent, read, save, publish, history, archive, create };
}
