import { lockCampaign } from '../db/campaign-lock.mjs';
import { schemaIdentifier } from '../db/namespace.mjs';
import { HttpError } from '../shared/errors.mjs';

const applicationNotFound = () => new HttpError(404, 'NOT_FOUND', 'Application not found.');
// Only fixed column references from this module may be passed here.
const timestamp = (column) =>
  `to_char(${column} AT TIME ZONE 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') || '+07:00'`;

export function createReviewRepository(database, { schemaName }) {
  const db = schemaIdentifier(schemaName);

  async function detail(tx, applicationId, userId) {
    const { rows } = await tx.query(
      `SELECT
      a.id, a.campaign_id AS "campaignId", c.name AS "campaignName",
      json_build_object('id', p.id, 'title', p.title) AS position,
      json_build_object('id', a.applicant_id, 'fullName', a.full_name,
        'studentId', a.student_id, 'email', a.email) AS applicant,
      CASE WHEN v.id IS NOT NULL THEN json_build_object('id', v.id, 'fileName', v.file_name,
        'mimeType', v.mime_type, 'sizeBytes', v.size_bytes) END AS cv,
      a.motivation, ARRAY(SELECT aa.slot_id FROM ${db}.application_availability aa
        JOIN ${db}.slots sl ON (sl.campaign_id, sl.id) = (aa.campaign_id, aa.slot_id)
        WHERE aa.application_id = a.id ORDER BY sl.starts_at, sl.id) AS "availabilitySlotIds",
      ${timestamp('a.submitted_at')} AS "submittedAt", a.status,
      CASE WHEN i.id IS NOT NULL THEN json_build_object('id', i.id, 'startsAt', ${timestamp('i.starts_at')},
        'endsAt', ${timestamp('i.ends_at')}, 'room', json_build_object('id', r.id, 'name', r.name)) END AS interview,
      CASE WHEN pub.published_at IS NOT NULL AND d.decision IS NOT NULL THEN json_build_object(
        'decision', d.decision, 'publishedAt', ${timestamp('pub.published_at')}) END AS result,
      COALESCE(a.reviewer_notes, '') AS "reviewerNotes",
      CASE WHEN ass.id IS NOT NULL THEN json_build_object('id', ass.id, 'interviewId', i.id,
        'notes', ass.notes, 'recommendation', ass.recommendation, 'submittedAt', ${timestamp('ass.submitted_at')}) END AS assessment,
      CASE WHEN pub.campaign_id IS NULL THEN d.decision END AS "draftResult"
      FROM ${db}.applications a
      JOIN ${db}.campaigns c ON c.id = a.campaign_id
      JOIN ${db}.users u ON u.club_id = c.club_id AND u.id = $2
      JOIN ${db}.positions p ON (p.campaign_id, p.id) = (a.campaign_id, a.position_id)
      LEFT JOIN ${db}.cvs v ON v.application_id = a.id
      LEFT JOIN ${db}.schedules s ON s.campaign_id = a.campaign_id AND s.state = 'confirmed'
      LEFT JOIN ${db}.interviews i ON (i.campaign_id, i.application_id) = (s.campaign_id, a.id)
      LEFT JOIN ${db}.rooms r ON r.id = i.room_id
      LEFT JOIN ${db}.assessments ass ON ass.interview_id = i.id
      LEFT JOIN ${db}.result_decisions d ON d.application_id = a.id
      LEFT JOIN ${db}.result_publications pub ON pub.campaign_id = a.campaign_id
      WHERE a.id = $1`,
      [applicationId, userId],
    );
    if (!rows[0]) throw applicationNotFound();
    return rows[0];
  }

  async function reconcileDraft(tx, campaignId, applicationId, status) {
    // The schedule feature derives diagnostics from persisted rows. Screening
    // adjusts only this application's membership in an existing draft.
    if (status === 'shortlisted') {
      await tx.query(
        `INSERT INTO ${db}.schedule_assignments (campaign_id, application_id, reason)
        SELECT campaign_id, $2, $3 FROM ${db}.schedules WHERE campaign_id = $1 AND state = 'draft'
        ON CONFLICT (campaign_id, application_id) DO NOTHING`,
        [campaignId, applicationId, 'This shortlisted application still needs a placement.'],
      );
    } else {
      await tx.query(
        `DELETE FROM ${db}.schedule_assignments a USING ${db}.schedules s
        WHERE a.campaign_id = $1 AND a.application_id = $2 AND s.campaign_id = a.campaign_id AND s.state = 'draft'`,
        [campaignId, applicationId],
      );
    }
  }

  return {
    list: (campaignId, userId) =>
      database.transaction(async (tx) => {
        await tx.query('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY');
        const campaign = await tx.query(
          `SELECT c.id FROM ${db}.campaigns c
        JOIN ${db}.users u ON u.club_id = c.club_id AND u.id = $2 WHERE c.id = $1`,
          [campaignId, userId],
        );
        if (!campaign.rows.length) throw new HttpError(404, 'NOT_FOUND', 'Campaign not found.');
        const { rows } = await tx.query(
          `SELECT a.id,
        json_build_object('id', a.applicant_id, 'fullName', a.full_name) AS applicant,
        json_build_object('id', p.id, 'title', p.title) AS position,
        ${timestamp('a.submitted_at')} AS "submittedAt", a.status
        FROM ${db}.applications a JOIN ${db}.positions p ON (p.campaign_id, p.id) = (a.campaign_id, a.position_id)
        WHERE a.campaign_id = $1 ORDER BY a.submitted_at, a.id`,
          [campaignId],
        );
        return rows;
      }),

    detail: (applicationId, userId) => detail(database, applicationId, userId),

    review: (applicationId, userId, changes) =>
      database.transaction(async (tx) => {
        const target = await tx.query(
          `SELECT a.campaign_id FROM ${db}.applications a
        JOIN ${db}.campaigns c ON c.id = a.campaign_id
        JOIN ${db}.users u ON u.club_id = c.club_id AND u.id = $2 WHERE a.id = $1`,
          [applicationId, userId],
        );
        const campaignId = target.rows[0]?.campaign_id;
        if (!campaignId || !(await lockCampaign(tx, { schemaName, campaignId, userId })))
          throw applicationNotFound();
        const {
          rows: [application],
        } = await tx.query(
          `SELECT a.status, s.state AS schedule_state FROM ${db}.applications a
        LEFT JOIN ${db}.schedules s ON s.campaign_id = a.campaign_id WHERE a.id = $1 AND a.campaign_id = $2`,
          [applicationId, campaignId],
        );
        if (!application) throw applicationNotFound();
        if (application.schedule_state === 'confirmed') {
          throw new HttpError(
            409,
            'CAMPAIGN_LOCKED',
            'This campaign is read-only after schedule confirmation.',
          );
        }
        await tx.query(
          `UPDATE ${db}.applications SET status = COALESCE($3, status), reviewer_notes = COALESCE($4, reviewer_notes)
        WHERE id = $1 AND campaign_id = $2`,
          [applicationId, campaignId, changes.status ?? null, changes.reviewerNotes ?? null],
        );
        if (
          application.schedule_state === 'draft' &&
          changes.status &&
          changes.status !== application.status
        ) {
          await reconcileDraft(tx, campaignId, applicationId, changes.status);
        }
        return detail(tx, applicationId, userId);
      }),

    async authorizedCv(applicationId, { userId, role }) {
      const { rows } = await database.query(
        `SELECT v.file_name, v.storage_key
        FROM ${db}.cvs v JOIN ${db}.applications a ON a.id = v.application_id
        JOIN ${db}.campaigns c ON c.id = a.campaign_id
        JOIN ${db}.users u ON u.club_id = c.club_id AND u.id = $2
        WHERE a.id = $1 AND ($3 = 'executive' OR ($3 = 'applicant' AND a.applicant_id = u.id)
          OR ($3 = 'interviewer' AND c.status='published' AND (c.is_current OR c.archived_at IS NOT NULL) AND EXISTS (
            SELECT 1 FROM ${db}.interviews i JOIN ${db}.schedules s ON s.campaign_id = i.campaign_id
            WHERE i.campaign_id = a.campaign_id AND i.application_id = a.id AND i.interviewer_id = u.id
              AND s.state = 'confirmed')))`,
        [applicationId, userId, role],
      );
      return rows[0];
    },
  };
}
