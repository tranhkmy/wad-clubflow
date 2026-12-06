import assert from 'node:assert/strict';
import test from 'node:test';
import { schemaIdentifier } from '../src/db/namespace.mjs';
import { createFixture, demoAccounts } from '../test-support/fixture.mjs';

const campaign = 'CF-2026-01';
const mine = '/api/interviews/mine';
const interview = (id) => `/api/interviews/${id}`;
const results = `/api/campaigns/${campaign}/results`;
const publish = `${results}/publish`;
const interviewEnd = '2026-12-01T09:20:00+07:00';
const complete = '2026-12-01T10:00:00+07:00';
const published = '2026-12-01T10:05:00+07:00';
const note = 'Relevant writing experience.';
const assessment = { notes: 'Clear examples.', recommendation: 'pass' };

async function scenario(t) {
  const fixture = await createFixture();
  t.after(fixture.dispose);
  const db = schemaIdentifier(fixture.schemaName);
  const query = fixture.database.query;
  const tokens = new Map();

  async function request(path, { as = 'exec', method = 'GET', body } = {}) {
    if (as && !tokens.has(as)) {
      const { email, password } = demoAccounts.find(({ id }) => id === as);
      const login = await fixture.login({ email, password });
      assert.equal(login.response.status, 200);
      tokens.set(as, login.body.token);
    }
    const headers = {};
    if (as) headers.Authorization = `Bearer ${tokens.get(as)}`;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const res = await fetch(fixture.base + path, {
      method, headers, body: body === undefined ? undefined : JSON.stringify(body),
    });
    return { status: res.status, body: await res.json() };
  }

  // P11's eventual persisted output, with deliberately non-derived interview IDs.
  async function confirm(at = complete) {
    await fixture.database.transaction(async (tx) => {
      await tx.query(`UPDATE ${db}.applications SET status = 'shortlisted' WHERE id = ANY($1::text[])`, [['A01', 'A02']]);
      await tx.query(`UPDATE ${db}.campaigns SET applications_closed = true WHERE id = $1`, [campaign]);
      await tx.query(`INSERT INTO ${db}.schedules (campaign_id, state, confirmed_at) VALUES ($1, 'confirmed', $2)`,
        [campaign, '2026-11-30T18:00:00+07:00']);
      await tx.query(`INSERT INTO ${db}.schedule_assignments (campaign_id, application_id, interviewer_id, room_id, slot_id)
        VALUES ($1, 'A01', 'int-content', 'R01', 'slot-0900'), ($1, 'A02', 'int-comms', 'R02', 'slot-0920')`, [campaign]);
      await tx.query(`INSERT INTO ${db}.interviews (id, campaign_id, application_id, interviewer_id, room_id, slot_id, starts_at, ends_at)
        SELECT input.id, a.campaign_id, a.application_id, a.interviewer_id, a.room_id, a.slot_id, s.starts_at, s.ends_at
          FROM ${db}.schedule_assignments a JOIN ${db}.slots s ON (s.campaign_id, s.id) = (a.campaign_id, a.slot_id)
          JOIN (VALUES ('I21', 'A01'), ('I34', 'A02')) AS input(id, application_id) ON input.application_id = a.application_id
         WHERE a.campaign_id = $1`, [campaign]);
      await tx.query(`UPDATE ${db}.id_counters SET next_value = 35 WHERE name = 'interview'`);
      await tx.query(`UPDATE ${db}.workflow_state SET phase = 'interviews_complete', current_at = $2 WHERE campaign_id = $1`, [campaign, at]);
    });
  }

  const putAssessment = (id, as, body = assessment) => request(`${interview(id)}/assessment`, { method: 'PUT', as, body });
  const decide = (id, decision, as = 'exec') => request(`/api/applications/${id}/result`, { method: 'PATCH', as, body: { decision } });
  const publishResults = (as = 'exec') => request(publish, { method: 'POST', as });

  async function publicationState() {
    const { rows: [state] } = await query(`SELECT current_at, phase,
      (SELECT count(*)::int FROM ${db}.result_publications WHERE campaign_id = $1) AS publications,
      (SELECT count(*)::int FROM ${db}.notifications WHERE campaign_id = $1) AS notifications,
      (SELECT next_value FROM ${db}.id_counters WHERE name = 'notification') AS next_notification
      FROM ${db}.workflow_state WHERE campaign_id = $1`, [campaign]);
    return state;
  }

  return { request, query, db, confirm, putAssessment, decide, publishResults, publicationState };
}

function expect(response, status, code) {
  assert.equal(response.status, status, JSON.stringify(response.body));
  if (code) assert.equal(response.body.error?.code, code);
  return response.body;
}

test('S4 assigned interview reads use persisted IDs and exclude other assignments and screening notes', async (t) => {
  const { request, confirm } = await scenario(t);
  assert.deepEqual(expect(await request(mine, { as: 'int-content' }), 200), { interviews: [] });
  expect(await request(interview('I21'), { as: 'int-content' }), 404, 'NOT_FOUND');
  await confirm();
  for (const [as, id, applicantId, foreignId] of [['int-content', 'I21', 'A01', 'I34'], ['int-comms', 'I34', 'A02', 'I21']]) {
    const { interviews } = expect(await request(mine, { as }), 200);
    assert.equal(interviews.length, 1);
    const [assigned] = interviews;
    assert.equal(assigned.id, id);
    assert.equal(assigned.applicationId, applicantId);
    assert.equal(assigned.cv.id, `cv-${applicantId}`);
    assert.equal(assigned.assessment, null);
    assert.deepEqual(expect(await request(interview(id), { as }), 200), { interview: assigned });
    assert.ok(!JSON.stringify(assigned).includes(note));
    for (const field of ['reviewerNotes', 'draftResult']) assert.ok(!Object.hasOwn(assigned, field));
    assert.deepEqual(expect(await request(interview(foreignId), { as }), 404, 'NOT_FOUND'),
      expect(await request(interview('I99'), { as }), 404, 'NOT_FOUND'));
  }
  for (const path of [mine, interview('I21')]) {
    expect(await request(path, { as: null }), 401, 'UNAUTHORIZED');
    for (const as of ['exec', 'studentA']) expect(await request(path, { as }), 403, 'FORBIDDEN');
  }
});

test('R8 assessment uses the persisted clock and one saved record across retries', async (t) => {
  const { request, confirm, query, db, putAssessment } = await scenario(t);
  await confirm('2026-12-01T09:19:59+07:00');
  expect(await putAssessment('I21', 'int-content'), 409, 'INTERVIEW_NOT_COMPLETED');
  assert.deepEqual((await query(`SELECT id FROM ${db}.assessments`)).rows, []);
  await query(`UPDATE ${db}.workflow_state SET current_at = $2 WHERE campaign_id = $1`, [campaign, interviewEnd]);
  const saved = expect(await putAssessment('I21', 'int-content', { ...assessment, notes: ' Clear examples. ' }), 201);
  assert.deepEqual(saved, { assessment: { id: 'AS01', interviewId: 'I21', ...assessment, submittedAt: interviewEnd } });
  await query(`UPDATE ${db}.workflow_state SET current_at = $2 WHERE campaign_id = $1`, [campaign, complete]);
  assert.deepEqual(expect(await putAssessment('I21', 'int-content'), 200), saved);
  expect(await putAssessment('I21', 'int-content', { ...assessment, recommendation: 'fail' }), 409, 'ASSESSMENT_EXISTS');
  expect(await putAssessment('I21', 'int-content', { notes: '  ', recommendation: 'maybe' }), 400, 'VALIDATION_ERROR');
  expect(await putAssessment('I21', 'int-comms'), 404, 'NOT_FOUND');
  expect(await putAssessment('I21', 'exec'), 403, 'FORBIDDEN');
  expect(await putAssessment('I21', null), 401, 'UNAUTHORIZED');
  const detail = expect(await request(interview('I21'), { as: 'int-content' }), 200);
  assert.deepEqual(detail.interview.assessment, saved.assessment);
  assert.deepEqual((await query(`SELECT id, interview_id FROM ${db}.assessments`)).rows, [{ id: 'AS01', interview_id: 'I21' }]);
});

test('R8 draft decisions belong to individual applications and do not publish or change screening', async (t) => {
  const { request, confirm, decide, publicationState } = await scenario(t);
  const initial = expect(await request(results), 200);
  assert.equal(initial.publishedAt, null);
  assert.deepEqual(initial.applications.map((row) => row.applicationId), ['A01', 'A02', 'A03']);
  expect(await decide('A01', 'pass'), 409, 'SCHEDULE_NOT_READY');
  await confirm('2026-12-01T09:25:00+07:00');
  expect(await decide('A02', 'fail'), 409, 'INTERVIEW_NOT_COMPLETED');
  const snapshot = await publicationState();
  assert.deepEqual(expect(await decide('A01', 'fail'), 200), { applicationId: 'A01', decision: 'fail', publishedAt: null });
  expect(await decide('A01', 'pass'), 200);
  expect(await decide('A03', 'fail'), 200);
  expect(await decide('A02', 'pass', 'studentA'), 403, 'FORBIDDEN');
  expect(await decide('A02', 'pass', null), 401, 'UNAUTHORIZED');
  expect(await decide('A99', 'pass'), 404, 'NOT_FOUND');
  expect(await decide('A01', 'maybe'), 400, 'VALIDATION_ERROR');
  for (const as of ['studentA', 'int-content']) expect(await request(results, { as }), 403, 'FORBIDDEN');
  const result = expect(await request(results), 200);
  assert.equal(result.publishedAt, null);
  assert.deepEqual(result.applications.map(({ applicationId, screeningStatus, interviewId, decision }) =>
    [applicationId, screeningStatus, interviewId, decision]), [
    ['A01', 'shortlisted', 'I21', 'pass'], ['A02', 'shortlisted', 'I34', null], ['A03', 'rejected', null, 'fail'],
  ]);
  assert.deepEqual(await publicationState(), snapshot);
});

test('R8 publication is atomic across readiness refusals, duplicate requests and recipient-scoped notifications', async (t) => {
  const { request, query, db, confirm, putAssessment, decide, publishResults, publicationState } = await scenario(t);
  await confirm();
  expect(await request(results), 200);
  const before = await publicationState();
  const refused = expect(await publishResults(), 409, 'RESULTS_NOT_READY');
  assert.deepEqual(Object.keys(refused.error.fields).sort(), ['applications.A01', 'applications.A02', 'applications.A03']);
  assert.deepEqual(await publicationState(), before);
  expect(await decide('A01', 'pass'), 200);
  expect(await decide('A02', 'fail'), 200);
  expect(await decide('A03', 'fail'), 200);
  expect(await putAssessment('I21', 'int-content'), 201);
  const missingAssessment = expect(await publishResults(), 409, 'RESULTS_NOT_READY');
  assert.ok(missingAssessment.error.fields['applications.A02']);
  assert.deepEqual(await publicationState(), before);
  expect(await putAssessment('I34', 'int-comms'), 201);
  expect(await publishResults('studentA'), 403, 'FORBIDDEN');
  expect(await publishResults(null), 401, 'UNAUTHORIZED');

  // Force one notification write to fail after all readiness checks succeed.
  await query(`ALTER TABLE ${db}.notifications ADD CONSTRAINT fixture_reject_a02 CHECK (application_id <> 'A02')`);
  expect(await publishResults(), 500);
  assert.deepEqual(await publicationState(), before);
  await query(`ALTER TABLE ${db}.notifications DROP CONSTRAINT fixture_reject_a02`);

  const expected = { campaignId: campaign, publishedAt: published, publishedApplicationIds: ['A01', 'A02', 'A03'] };
  const [first, second] = await Promise.all([publishResults(), publishResults()]);
  assert.deepEqual(expect(first, 200), expected);
  assert.deepEqual(expect(second, 200), expected);
  assert.deepEqual(await publicationState(), { current_at: new Date(published), phase: 'results_published', publications: 1,
    notifications: 3, next_notification: 4 });
  const { rows } = await query(`SELECT id, application_id, recipient_id, kind, message, created_at FROM ${db}.notifications ORDER BY id`);
  assert.deepEqual(rows.map(({ id, application_id, recipient_id }) => [id, application_id, recipient_id]), [
    ['N01', 'A01', 'studentA'], ['N02', 'A02', 'studentA'], ['N03', 'A03', 'studentB'],
  ]);
  for (const notification of rows) {
    assert.equal(notification.kind, 'application_result');
    assert.equal(notification.message, `The result for application ${notification.application_id} has been published. Open it to view the decision.`);
    assert.deepEqual(notification.created_at, new Date(published));
  }
  expect(await decide('A01', 'fail'), 409, 'RESULTS_PUBLISHED');
  const after = expect(await request(results), 200);
  assert.equal(after.publishedAt, published);
  assert.deepEqual(after.applications.map(({ decision }) => decision), ['pass', 'fail', 'fail']);
});
