import { lockCampaign } from '../db/campaign-lock.mjs';
import { schemaIdentifier } from '../db/namespace.mjs';
import { HttpError } from '../shared/errors.mjs';

// These SQL expressions are constructed only from fixed column references below.
const time = (column) =>
  `to_char(${column} AT TIME ZONE 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD"T"HH24:MI:SS') || '+07:00'`;
const assessmentJson = `CASE WHEN x.id IS NOT NULL THEN json_build_object('id', x.id, 'interviewId', x.interview_id,
  'notes', x.notes, 'recommendation', x.recommendation, 'submittedAt', ${time('x.submitted_at')}) END`;
const missing = (resource) => new HttpError(404, 'NOT_FOUND', `${resource} not found.`);
const notCompleted = () =>
  new HttpError(409, 'INTERVIEW_NOT_COMPLETED', 'The interview has not completed yet.');
const notReady = (fields) =>
  new HttpError(409, 'RESULTS_NOT_READY', 'Results cannot be published yet.', fields);

export function createInterviewResultsRepository(database, { schemaName }) {
  const db = schemaIdentifier(schemaName);
  const rows = async (client, sql, values) => (await client.query(sql, values)).rows;

  async function history(userId) {
    return rows(
      database,
      `SELECT c.id,c.name,c.cancelled,c.archived_club_name AS "clubName",c.archived_at AS "archivedAt",
 count(i.id)::int AS "interviewCount"
 FROM ${db}.campaigns c
 JOIN ${db}.schedules s ON s.campaign_id=c.id AND s.state='confirmed'
 JOIN ${db}.interviews i ON i.campaign_id=c.id AND i.interviewer_id=$1
 WHERE c.archived_at IS NOT NULL
 GROUP BY c.id ORDER BY c.archived_at DESC,c.id`,
      [userId],
    );
  }

  async function assigned(userId, interviewId = null, archivedCampaignId = null) {
    const records = await rows(
      database,
      `SELECT i.id,c.cancelled,c.archived_at IS NOT NULL AS archived, i.campaign_id AS "campaignId", i.application_id AS "applicationId",
      json_build_object('id', a.applicant_id, 'fullName', a.full_name) AS applicant,
      json_build_object('id', p.id, 'title', p.title) AS position,
      ${time('i.starts_at')} AS "startsAt", ${time('i.ends_at')} AS "endsAt",
      json_build_object('id', r.id, 'name', r.name) AS room,
      CASE WHEN v.id IS NOT NULL THEN json_build_object('id', v.id, 'fileName', v.file_name,
        'mimeType', v.mime_type, 'sizeBytes', v.size_bytes) END AS cv,
      ${assessmentJson} AS assessment
      FROM ${db}.interviews i
      JOIN ${db}.campaigns c ON c.id=i.campaign_id AND c.status='published'
      JOIN ${db}.schedules s ON s.campaign_id = i.campaign_id AND s.state = 'confirmed'
      JOIN ${db}.applications a ON a.id = i.application_id
      JOIN ${db}.positions p ON (p.campaign_id, p.id) = (a.campaign_id, a.position_id)
      JOIN ${db}.rooms r ON r.id = i.room_id
      LEFT JOIN ${db}.cvs v ON v.application_id = a.id
      LEFT JOIN ${db}.assessments x ON x.interview_id = i.id
      WHERE i.interviewer_id = $1 AND ($2::text IS NULL OR i.id = $2)
      AND (
        (c.is_current AND $3::text IS NULL)
        OR (c.archived_at IS NOT NULL AND (c.id=$3 OR $2::text IS NOT NULL))
      )
      ORDER BY i.starts_at, i.id`,
      [userId, interviewId, archivedCampaignId],
    );
    return records.map(({ archived, cancelled, ...row }) =>
      archived ? { ...row, archived: true, ...(cancelled ? { cancelled: true } : {}) } : row,
    );
  }

  async function reserveIds(tx, name, count) {
    const [counter] = await rows(
      tx,
      `UPDATE ${db}.id_counters SET next_value = next_value + $2
      WHERE name = $1 RETURNING next_value - $2 AS first`,
      [name, count],
    );
    if (!counter) throw new Error(`Missing ${name} counter`);
    return counter.first;
  }

  async function results(campaignId, userId) {
    // One statement provides a consistent view of results and their publication.
    const [record] = await rows(
      database,
      `SELECT c.id AS "campaignId", ${time('pub.published_at')} AS "publishedAt",
      COALESCE((SELECT json_agg(json_build_object(
        'applicationId', a.id, 'applicant', json_build_object('id', a.applicant_id, 'fullName', a.full_name),
        'position', json_build_object('id', p.id, 'title', p.title), 'screeningStatus', a.status,
        'interviewId', i.id, 'assessment', ${assessmentJson}, 'decision', d.decision) ORDER BY a.id)
        FROM ${db}.applications a
        JOIN ${db}.positions p ON (p.campaign_id, p.id) = (a.campaign_id, a.position_id)
        LEFT JOIN ${db}.schedules s ON s.campaign_id = a.campaign_id AND s.state = 'confirmed'
        LEFT JOIN ${db}.interviews i ON i.campaign_id = s.campaign_id AND i.application_id = a.id
        LEFT JOIN ${db}.assessments x ON x.interview_id = i.id
        LEFT JOIN ${db}.result_decisions d ON d.application_id = a.id
        WHERE a.campaign_id = c.id), '[]'::json) AS applications
      FROM ${db}.campaigns c JOIN ${db}.users u ON u.club_id = c.club_id AND u.id = $2
      LEFT JOIN ${db}.result_publications pub ON pub.campaign_id = c.id WHERE c.id = $1`,
      [campaignId, userId],
    );
    if (!record) throw missing('Campaign');
    return record;
  }

  return {
    assigned,
    history,
    results,
    assess: (interviewId, userId, body, validate) =>
      database.transaction(async (tx) => {
        const [target] = await rows(
          tx,
          `SELECT campaign_id FROM ${db}.interviews
        WHERE id = $1 AND interviewer_id = $2`,
          [interviewId, userId],
        );
        if (
          !target ||
          !(await lockCampaign(tx, { schemaName, campaignId: target.campaign_id, userId }))
        )
          throw missing('Interview');
        const [state] = await rows(
          tx,
          `SELECT i.campaign_id, c.is_current, w.current_at >= i.ends_at AS complete,
        ${assessmentJson} AS assessment FROM ${db}.interviews i
        JOIN ${db}.campaigns c ON c.id=i.campaign_id AND c.status='published'
        JOIN ${db}.schedules s ON s.campaign_id = i.campaign_id AND s.state = 'confirmed'
        JOIN ${db}.workflow_state w ON w.campaign_id = i.campaign_id
        LEFT JOIN ${db}.assessments x ON x.interview_id = i.id
        WHERE i.id = $1 AND i.interviewer_id = $2 AND i.campaign_id = $3`,
          [interviewId, userId, target.campaign_id],
        );
        if (!state) throw missing('Interview');
        if (!state.is_current)
          throw new HttpError(409, 'CAMPAIGN_LOCKED', 'Archived interviews are read-only.');
        const { notes, recommendation } = validate(body);
        if (!state.complete) throw notCompleted();
        if (state.assessment) {
          if (
            state.assessment.notes === notes &&
            state.assessment.recommendation === recommendation
          ) {
            return { status: 200, assessment: state.assessment };
          }
          throw new HttpError(
            409,
            'ASSESSMENT_EXISTS',
            'This interview already has an assessment.',
          );
        }
        const id = `AS${String(await reserveIds(tx, 'assessment', 1)).padStart(2, '0')}`;
        const [assessment] = await rows(
          tx,
          `INSERT INTO ${db}.assessments (id, interview_id, interviewer_id, notes, recommendation, submitted_at)
        SELECT $1, $2, $3, $4, $5, current_at FROM ${db}.workflow_state WHERE campaign_id = $6
        RETURNING id, interview_id AS "interviewId", notes, recommendation, ${time('submitted_at')} AS "submittedAt"`,
          [id, interviewId, userId, notes, recommendation, state.campaign_id],
        );
        return { status: 201, assessment };
      }),

    decide: (applicationId, userId, body, validate) =>
      database.transaction(async (tx) => {
        const [target] = await rows(
          tx,
          `SELECT a.campaign_id FROM ${db}.applications a
        JOIN ${db}.campaigns c ON c.id = a.campaign_id JOIN ${db}.users u ON u.club_id = c.club_id AND u.id = $2
        WHERE a.id = $1`,
          [applicationId, userId],
        );
        if (
          !target ||
          !(await lockCampaign(tx, { schemaName, campaignId: target.campaign_id, userId }))
        )
          throw missing('Application');
        const [state] = await rows(
          tx,
          `SELECT s.state, pub.published_at IS NOT NULL AS published,
        i.id AS interview_id, w.current_at >= i.ends_at AS complete FROM ${db}.applications a
        LEFT JOIN ${db}.schedules s ON s.campaign_id = a.campaign_id
        LEFT JOIN ${db}.interviews i ON i.application_id = a.id
        LEFT JOIN ${db}.workflow_state w ON w.campaign_id = a.campaign_id
        LEFT JOIN ${db}.result_publications pub ON pub.campaign_id = a.campaign_id
        WHERE a.id = $1 AND a.campaign_id = $2`,
          [applicationId, target.campaign_id],
        );
        if (!state) throw missing('Application');
        if (state.published)
          throw new HttpError(409, 'RESULTS_PUBLISHED', 'Published results cannot be edited.');
        const { decision } = validate(body);
        if (state.state !== 'confirmed')
          throw new HttpError(409, 'SCHEDULE_NOT_READY', 'The schedule cannot be confirmed yet.');
        if (state.interview_id && !state.complete) throw notCompleted();
        await tx.query(
          `INSERT INTO ${db}.result_decisions (application_id, campaign_id, decision) VALUES ($1, $2, $3)
        ON CONFLICT (application_id) DO UPDATE SET decision = EXCLUDED.decision`,
          [applicationId, target.campaign_id, decision],
        );
        return { applicationId, decision, publishedAt: null };
      }),

    publish: (campaignId, userId) =>
      database.transaction(async (tx) => {
        if (!(await lockCampaign(tx, { schemaName, campaignId, userId })))
          throw missing('Campaign');
        const [existing] = await rows(
          tx,
          `SELECT ${time('published_at')} AS "publishedAt"
        FROM ${db}.result_publications WHERE campaign_id = $1`,
          [campaignId],
        );
        if (existing) {
          const notifications = await rows(
            tx,
            `SELECT application_id FROM ${db}.notifications
          WHERE campaign_id = $1 ORDER BY application_id`,
            [campaignId],
          );
          return {
            campaignId,
            publishedAt: existing.publishedAt,
            publishedApplicationIds: notifications.map((row) => row.application_id),
          };
        }

        const [schedule] = await rows(
          tx,
          `SELECT state FROM ${db}.schedules WHERE campaign_id = $1`,
          [campaignId],
        );
        if (schedule?.state !== 'confirmed')
          throw notReady({ campaign: 'Confirm the schedule before publishing results.' });
        const applications = await rows(
          tx,
          `SELECT a.id, a.applicant_id, a.status, d.decision, i.id AS interview_id,
        w.current_at >= i.ends_at AS complete, x.id AS assessment_id FROM ${db}.applications a
        LEFT JOIN ${db}.interviews i ON i.application_id = a.id
        LEFT JOIN ${db}.workflow_state w ON w.campaign_id = a.campaign_id
        LEFT JOIN ${db}.assessments x ON x.interview_id = i.id
        LEFT JOIN ${db}.result_decisions d ON d.application_id = a.id
        WHERE a.campaign_id = $1 ORDER BY a.id`,
          [campaignId],
        );
        const fields = {};
        for (const application of applications) {
          const field = `applications.${application.id}`;
          if (!application.decision) fields[field] = 'Enter a final decision.';
          else if (!application.interview_id && application.status === 'shortlisted')
            fields[field] = 'The confirmed interview is missing.';
          else if (application.interview_id && !application.complete)
            fields[field] = 'The interview has not completed yet.';
          else if (application.interview_id && !application.assessment_id)
            fields[field] = 'The interview assessment is missing.';
        }
        if (Object.keys(fields).length) throw notReady(fields);

        const [publication] = await rows(
          tx,
          `INSERT INTO ${db}.result_publications (campaign_id, published_at)
        SELECT w.campaign_id, GREATEST(w.current_at, ((i.interview_date + i.window_end) AT TIME ZONE 'Asia/Ho_Chi_Minh') + INTERVAL '5 minutes')
        FROM ${db}.workflow_state w JOIN ${db}.interview_setups i ON i.campaign_id = w.campaign_id
        WHERE w.campaign_id = $1 RETURNING ${time('published_at')} AS "publishedAt"`,
          [campaignId],
        );
        if (!publication) throw new Error('Missing publication clock');
        await tx.query(
          `UPDATE ${db}.workflow_state w SET current_at = p.published_at, phase = 'results_published'
        FROM ${db}.result_publications p WHERE w.campaign_id = $1 AND p.campaign_id = w.campaign_id`,
          [campaignId],
        );
        if (applications.length) {
          const first = await reserveIds(tx, 'notification', applications.length);
          const ids = applications.map((_, index) => `N${String(first + index).padStart(2, '0')}`);
          const messages = applications.map(
            ({ id }) =>
              `The result for application ${id} has been published. Open it to view the decision.`,
          );
          await tx.query(
            `INSERT INTO ${db}.notifications (id, campaign_id, application_id, recipient_id, message, created_at)
          SELECT n.id, $1, n.application_id, n.recipient_id, n.message, p.published_at
          FROM unnest($2::text[], $3::text[], $4::text[], $5::text[]) AS n(id, application_id, recipient_id, message)
          JOIN ${db}.result_publications p ON p.campaign_id = $1`,
            [
              campaignId,
              ids,
              applications.map(({ id }) => id),
              applications.map(({ applicant_id }) => applicant_id),
              messages,
            ],
          );
        }
        return {
          campaignId,
          publishedAt: publication.publishedAt,
          publishedApplicationIds: applications.map(({ id }) => id),
        };
      }),
  };
}
