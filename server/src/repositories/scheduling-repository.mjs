import { lockCampaign } from '../db/campaign-lock.mjs';
import { schemaIdentifier } from '../db/namespace.mjs';
import { readCampaignSlots } from './interview-setup-repository.mjs';
import { HttpError, validationError } from '../shared/errors.mjs';
import { createScheduleModel } from '../services/scheduling.mjs';

const stamp = (column) =>
  `to_char(${column} AT TIME ZONE 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') || '+07:00'`;
const locked = () =>
  new HttpError(409, 'CAMPAIGN_LOCKED', 'This campaign is read-only after schedule confirmation.');

export function createScheduleRepository(database, { schemaName }) {
  const db = schemaIdentifier(schemaName);
  const rows = async (tx, sql, args) => (await tx.query(sql, args)).rows;

  async function load(tx, campaignId) {
    const [campaign] = await rows(
      tx,
      `SELECT c.id, c.status, c.applications_closed AS "applicationsClosed",
      ${stamp('c.closes_at')} AS "closesAt", ${stamp('w.current_at')} AS "currentAt",
      to_char(i.interview_date, 'YYYY-MM-DD') AS "interviewDate", i.slot_duration_minutes AS "slotDurationMinutes",
      to_char(i.window_start, 'HH24:MI') AS "windowStart", to_char(i.window_end, 'HH24:MI') AS "windowEnd",
      s.state, ${stamp('s.confirmed_at')} AS "confirmedAt"
      FROM ${db}.campaigns c LEFT JOIN ${db}.workflow_state w ON w.campaign_id=c.id
      LEFT JOIN ${db}.interview_setups i ON i.campaign_id=c.id
      LEFT JOIN ${db}.schedules s ON s.campaign_id=c.id WHERE c.id=$1`,
      [campaignId],
    );
    const applications = await rows(
      tx,
      `SELECT a.id, a.status, ${stamp('a.submitted_at')} AS "submittedAt",
      json_build_object('id', a.applicant_id, 'fullName', a.full_name) AS applicant,
      json_build_object('id', p.id, 'title', p.title) AS position,
      ARRAY(SELECT v.slot_id FROM ${db}.application_availability v WHERE v.application_id=a.id AND v.campaign_id=$1) AS "availabilitySlotIds"
      FROM ${db}.applications a JOIN ${db}.positions p ON (p.campaign_id,p.id)=(a.campaign_id,a.position_id)
      WHERE a.campaign_id=$1 ORDER BY a.submitted_at,a.id`,
      [campaignId],
    );
    const interviewers = await rows(
      tx,
      `SELECT u.id,u.name,
      ARRAY(SELECT p.position_id FROM ${db}.interviewer_positions p WHERE p.campaign_id=$1 AND p.interviewer_id=u.id) AS "positionIds",
      ARRAY(SELECT v.slot_id FROM ${db}.interviewer_availability v WHERE v.campaign_id=$1 AND v.interviewer_id=u.id) AS "availabilitySlotIds"
      FROM ${db}.users u JOIN ${db}.campaigns c ON c.club_id=u.club_id WHERE c.id=$1 AND u.role='interviewer' ORDER BY u.id`,
      [campaignId],
    );
    const rooms = await rows(
      tx,
      `SELECT r.id,r.name,
      ARRAY(SELECT v.slot_id FROM ${db}.room_availability v WHERE v.campaign_id=$1 AND v.room_id=r.id) AS "availabilitySlotIds"
      FROM ${db}.selected_rooms sr JOIN ${db}.rooms r ON r.id=sr.room_id WHERE sr.campaign_id=$1 ORDER BY r.id`,
      [campaignId],
    );
    const slots = await readCampaignSlots(tx, { schemaName, campaignId });
    const assignments = await rows(
      tx,
      `SELECT application_id AS "applicationId", interviewer_id AS "interviewerId",
      room_id AS "roomId",slot_id AS "slotId",reason FROM ${db}.schedule_assignments WHERE campaign_id=$1`,
      [campaignId],
    );
    const setup = {
      ...campaign,
      interviewers,
      availableRooms: rooms,
      selectedRoomIds: rooms.map((r) => r.id),
      slots,
    };
    const model = createScheduleModel({
      campaign,
      setup,
      applications,
      now: () => campaign.currentAt,
      draft: new Map(assignments.map((row) => [row.applicationId, row])),
      confirmedAt: campaign.confirmedAt,
      generated: Boolean(campaign.state),
    });
    return { campaign, model, setup };
  }

  async function save(tx, campaignId, inputs) {
    await tx.query(
      `INSERT INTO ${db}.schedules(campaign_id,state) VALUES($1,'draft') ON CONFLICT(campaign_id) DO NOTHING`,
      [campaignId],
    );
    await tx.query(`DELETE FROM ${db}.schedule_assignments WHERE campaign_id=$1`, [campaignId]);
    for (const row of inputs.values()) {
      await tx.query(
        `INSERT INTO ${db}.schedule_assignments(campaign_id,application_id,interviewer_id,room_id,slot_id,reason)
        VALUES($1,$2,$3,$4,$5,$6)`,
        [
          campaignId,
          row.applicationId,
          row.interviewerId,
          row.roomId,
          row.slotId,
          row.reason ?? null,
        ],
      );
    }
  }

  function checkReady(view) {
    const blockers = view.schedule.confirmation.blockers;
    if (view.schedule.confirmation.canConfirm) return;
    const fields = {};
    if (blockers.some((b) => b.code === 'CAMPAIGN_OPEN')) {
      fields.campaign = 'Generate the schedule to close applications before confirmation.';
    } else
      for (const blocker of blockers) {
        const keys = blocker.applicationIds.length
          ? blocker.applicationIds.map((id) => 'assignments.' + id)
          : ['assignments'];
        for (const key of keys)
          fields[key] = [fields[key], blocker.message].filter(Boolean).join(' ');
      }
    throw new HttpError(409, 'SCHEDULE_NOT_READY', 'The schedule cannot be confirmed yet.', fields);
  }

  async function confirm(tx, campaignId, state) {
    const view = state.model.view();
    checkReady(view);
    const assignments = view.schedule.assignments;
    if (assignments.length) {
      const [counter] = await rows(
        tx,
        `UPDATE ${db}.id_counters SET next_value=next_value+$1
        WHERE name='interview' RETURNING next_value-$1 AS first`,
        [assignments.length],
      );
      // The counter uses its own parameter, not request-generated identifiers.
      for (const [index, row] of assignments.entries()) {
        const id = 'I' + String(counter.first + index).padStart(2, '0');
        await tx.query(
          `INSERT INTO ${db}.interviews(id,campaign_id,application_id,interviewer_id,room_id,slot_id,starts_at,ends_at)
          VALUES($1,$2,$3,$4,$5,$6,$7,$8)`,
          [
            id,
            campaignId,
            row.applicationId,
            row.interviewer.id,
            row.room.id,
            row.slotId,
            row.startsAt,
            row.endsAt,
          ],
        );
      }
    }
    await tx.query(
      `UPDATE ${db}.schedules SET state='confirmed',confirmed_at=(SELECT current_at FROM ${db}.workflow_state WHERE campaign_id=$1)
      WHERE campaign_id=$1`,
      [campaignId],
    );
    await tx.query(
      `UPDATE ${db}.workflow_state SET phase='interviews_complete',current_at=GREATEST(current_at,
      (SELECT max(ends_at) FROM ${db}.slots WHERE campaign_id=$1)) WHERE campaign_id=$1`,
      [campaignId],
    );
  }

  return async function execute(campaignId, userId, action, body) {
    return database.transaction(async (tx) => {
      if (
        !(await lockCampaign(tx, { schemaName, campaignId, userId, readOnly: action === 'read' }))
      )
        throw new HttpError(404, 'NOT_FOUND', 'Campaign not found.');
      const state = await load(tx, campaignId);
      if (action === 'read') return state.model.view();
      if (state.campaign.state === 'confirmed') throw locked();
      if (action === 'generate') {
        const { setup, campaign } = state;
        const fields = {};
        if (campaign.status !== 'published' || !campaign.closesAt)
          fields.campaign = 'Publish a complete campaign.';
        if (!setup.interviewDate || !setup.slotDurationMinutes || !setup.slots.length)
          fields.interviewDate = 'Complete interview setup.';
        if (!setup.selectedRoomIds.length) fields.selectedRoomIds = 'Select interview rooms.';
        if (!setup.interviewers.some((p) => p.positionIds.length))
          fields.interviewerAssignments = 'Assign qualified interviewers.';
        if (Object.keys(fields).length) throw validationError(fields);
        await save(tx, campaignId, state.model.generate());
        await tx.query(`UPDATE ${db}.campaigns SET applications_closed=true WHERE id=$1`, [
          campaignId,
        ]);
        await tx.query(
          `UPDATE ${db}.workflow_state SET current_at=GREATEST(current_at,$2::timestamptz),phase='closed' WHERE campaign_id=$1`,
          [campaignId, campaign.closesAt],
        );
      } else if (action === 'confirm') {
        await confirm(tx, campaignId, state);
      } else {
        const { fields, next } = state.model.validate(body);
        if (Object.keys(fields).length) throw validationError(fields);
        if (action === 'validate') return state.model.view(next);
        await save(tx, campaignId, next);
      }
      return (await load(tx, campaignId)).model.view();
    });
  };
}
