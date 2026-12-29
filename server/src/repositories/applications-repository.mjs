import { schemaIdentifier } from '../db/namespace.mjs';
import { HttpError, validationError } from '../shared/errors.mjs';
import { lockCampaign } from '../db/campaign-lock.mjs';
const time = (column) =>
  `to_char(${column} AT TIME ZONE 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') || '+07:00'`;
export function createApplicationRepository(database, { schemaName }) {
  const db = schemaIdentifier(schemaName);
  async function notifications(userId) {
    return (
      await database.query(
        `SELECT n.id,n.application_id AS "applicationId",n.kind,n.message,${time('n.created_at')} AS "createdAt"
   FROM ${db}.notifications n JOIN ${db}.applications a ON a.id=n.application_id AND a.applicant_id=n.recipient_id
   JOIN ${db}.result_publications p ON p.campaign_id=n.campaign_id
   WHERE n.recipient_id=$1 ORDER BY n.created_at DESC,n.id DESC`,
        [userId],
      )
    ).rows;
  }
  async function own(tx, userId, id = null) {
    return (
      await tx.query(
        `SELECT a.id,c.cancelled,a.campaign_id AS "campaignId",c.name AS "campaignName",
   json_build_object('id',p.id,'title',p.title) AS position,
   json_build_object('id',a.applicant_id,'fullName',a.full_name,'studentId',a.student_id,'email',a.email) AS applicant,
   json_build_object('id',v.id,'fileName',v.file_name,'mimeType',v.mime_type,'sizeBytes',v.size_bytes) AS cv,
   a.motivation,ARRAY(SELECT av.slot_id FROM ${db}.application_availability av JOIN ${db}.slots sl ON sl.campaign_id=av.campaign_id AND sl.id=av.slot_id WHERE av.application_id=a.id ORDER BY sl.starts_at,sl.id) AS "availabilitySlotIds",
   ${time('a.submitted_at')} AS "submittedAt",a.status,
   CASE WHEN i.id IS NOT NULL AND sc.state='confirmed' THEN json_build_object('id',i.id,'startsAt',${time('i.starts_at')},'endsAt',${time('i.ends_at')},'room',json_build_object('id',r.id,'name',r.name)) END AS interview,
   CASE WHEN pub.published_at IS NOT NULL AND d.decision IS NOT NULL THEN json_build_object('decision',d.decision,'publishedAt',${time('pub.published_at')}) END AS result
   FROM ${db}.applications a JOIN ${db}.campaigns c ON c.id=a.campaign_id
   JOIN ${db}.positions p ON p.campaign_id=a.campaign_id AND p.id=a.position_id JOIN ${db}.cvs v ON v.application_id=a.id
   LEFT JOIN ${db}.schedules sc ON sc.campaign_id=a.campaign_id
   LEFT JOIN ${db}.interviews i ON i.application_id=a.id AND i.campaign_id=a.campaign_id AND sc.state='confirmed'
   LEFT JOIN ${db}.rooms r ON r.id=i.room_id
   LEFT JOIN ${db}.result_publications pub ON pub.campaign_id=a.campaign_id
   LEFT JOIN ${db}.result_decisions d ON d.application_id=a.id
   WHERE a.applicant_id=$1 AND ($2::text IS NULL OR a.id=$2) ORDER BY a.submitted_at,a.id`,
        [userId, id],
      )
    ).rows.map(({ cancelled, ...row }) =>
      cancelled ? { ...row, cancelled: true, interview: null } : row,
    );
  }
  async function state(tx, campaignId, userId) {
    if (!(await lockCampaign(tx, { schemaName, campaignId, userId })))
      throw new HttpError(404, 'NOT_FOUND', 'Campaign not found.');
    const c = (
      await tx.query(
        `SELECT c.*,s.state,w.current_at FROM ${db}.campaigns c LEFT JOIN ${db}.schedules s ON s.campaign_id=c.id LEFT JOIN ${db}.workflow_state w ON w.campaign_id=c.id WHERE c.id=$1`,
        [campaignId],
      )
    ).rows[0];
    if (!c.is_current || c.status !== 'published')
      throw new HttpError(404, 'NOT_FOUND', 'Campaign not found.');
    if (c.state === 'confirmed')
      throw new HttpError(
        409,
        'CAMPAIGN_LOCKED',
        'This campaign is read-only after schedule confirmation.',
      );
    if (
      c.applications_closed ||
      c.state ||
      !c.opens_at ||
      new Date(c.opens_at) > new Date(c.current_at)
    )
      throw new HttpError(409, 'CAMPAIGN_CLOSED', 'This campaign is closed for applications.');
    return c;
  }
  return {
    notifications,
    own: (user, id) => own(database, user, id),
    check: (campaign, user) => database.transaction((tx) => state(tx, campaign, user)),
    submit: (campaignId, userId, input, persist) =>
      database.transaction(async (tx) => {
        const c = await state(tx, campaignId, userId);
        const position = (
          await tx.query(`SELECT id FROM ${db}.positions WHERE campaign_id=$1 AND id=$2`, [
            campaignId,
            input.positionId,
          ])
        ).rows[0];
        if (!position) throw new HttpError(404, 'NOT_FOUND', 'Position not found.');
        const slots = (
          await tx.query(`SELECT id FROM ${db}.slots WHERE campaign_id=$1 AND id=ANY($2::text[])`, [
            campaignId,
            input.slots,
          ])
        ).rows;
        if (slots.length !== input.slots.length)
          throw validationError({ availabilitySlotIds: 'Select available campaign slots.' });
        const duplicate = (
          await tx.query(
            `SELECT id FROM ${db}.applications WHERE campaign_id=$1 AND applicant_id=$2 AND position_id=$3`,
            [campaignId, userId, input.positionId],
          )
        ).rows[0];
        if (duplicate) {
          const e = new HttpError(
            409,
            'APPLICATION_EXISTS',
            'You already have an application for this position.',
            { positionId: 'Open your existing application for this position.' },
          );
          e.applicationId = duplicate.id;
          throw e;
        }
        const next = (
          await tx.query(
            `UPDATE ${db}.id_counters SET next_value=next_value+1 WHERE name='application' RETURNING next_value-1 AS n`,
          )
        ).rows[0];
        if (!next) throw new Error('Missing application counter');
        const id = 'A' + String(next.n).padStart(2, '0');
        await tx.query(
          `INSERT INTO ${db}.applications (id,campaign_id,applicant_id,position_id,full_name,student_id,email,motivation,submitted_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
          [
            id,
            campaignId,
            userId,
            input.positionId,
            input.fullName,
            input.studentId,
            input.email,
            input.motivation,
            c.current_at,
          ],
        );
        for (const slot of input.slots)
          await tx.query(
            `INSERT INTO ${db}.application_availability (campaign_id,application_id,slot_id) VALUES ($1,$2,$3)`,
            [campaignId, id, slot],
          );
        const key = await persist();
        await tx.query(
          `INSERT INTO ${db}.cvs (id,application_id,file_name,mime_type,size_bytes,storage_key) VALUES ($1,$2,$3,$4,$5,$6)`,
          ['cv-' + id, id, input.file.name, 'application/pdf', input.file.bytes.length, key],
        );
        return (await own(tx, userId, id))[0];
      }),
  };
}
