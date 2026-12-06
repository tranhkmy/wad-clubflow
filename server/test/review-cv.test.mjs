import assert from 'node:assert/strict';
import { readFile, unlink } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import { schemaIdentifier } from '../src/db/namespace.mjs';
import { createFixture, demoAccounts } from '../test-support/fixture.mjs';

const campaign = 'CF-2026-01';
const list = `/api/campaigns/${campaign}/applications`;
const detail = (id) => `/api/applications/${encodeURIComponent(id)}`;
const review = (id) => `${detail(id)}/review`;
const cv = (id) => `${detail(id)}/cv`;
const privateNote = 'Relevant writing experience.';
const confirmedAt = '2026-11-30T18:00:00+07:00';

async function scenario(t) {
  const fixture = await createFixture();
  t.after(fixture.dispose);
  const db = schemaIdentifier(fixture.schemaName);
  const query = fixture.database.query;
  const tokens = new Map();
  const pdfPath = (id) => join(fixture.config.uploadDir, 'clubflow', 'seed', `${id}.pdf`);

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
    const response = await fetch(fixture.base + path, {
      method, headers, body: body === undefined ? undefined : JSON.stringify(body),
    });
    const contentType = response.headers.get('content-type');
    const data = contentType?.includes('application/json') ? await response.json() : Buffer.from(await response.arrayBuffer());
    return { status: response.status, headers: response.headers, data };
  }

  async function draft() {
    await query(`UPDATE ${db}.applications SET status = 'shortlisted' WHERE id = ANY($1::text[])`, [['A01', 'A02']]);
    await query(`INSERT INTO ${db}.schedules (campaign_id) VALUES ($1)`, [campaign]);
    await query(`INSERT INTO ${db}.schedule_assignments (campaign_id, application_id, interviewer_id, room_id, slot_id)
      VALUES ($1, $2, $3, $4, $5), ($1, $6, $7, $4, $8)`,
    [campaign, 'A01', 'int-content', 'R01', 'slot-0900', 'A02', 'int-comms', 'slot-0920']);
  }

  async function confirm() {
    await fixture.database.transaction(async (tx) => {
      await tx.query(`UPDATE ${db}.schedules SET state = 'confirmed', confirmed_at = $2 WHERE campaign_id = $1`, [campaign, confirmedAt]);
      await tx.query(`INSERT INTO ${db}.interviews (id, campaign_id, application_id, interviewer_id, room_id, slot_id, starts_at, ends_at)
        SELECT inputs.id, a.campaign_id, a.application_id, a.interviewer_id, a.room_id, a.slot_id, s.starts_at, s.ends_at
          FROM ${db}.schedule_assignments a JOIN ${db}.slots s ON (s.campaign_id, s.id) = (a.campaign_id, a.slot_id)
          JOIN unnest($2::text[], $3::text[]) AS inputs(id, application_id) ON inputs.application_id = a.application_id
         WHERE a.campaign_id = $1`, [campaign, ['I01', 'I02'], ['A01', 'A02']]);
      await tx.query(`UPDATE ${db}.campaigns SET applications_closed = true WHERE id = $1`, [campaign]);
      await tx.query(`UPDATE ${db}.workflow_state SET phase = 'interviews_complete', current_at = $2 WHERE campaign_id = $1`,
      [campaign, '2026-12-01T10:00:00+07:00']);
    });
  }

  return { db, query, request, draft, confirm, pdfPath };
}

function status(result, expected) {
  assert.equal(result.status, expected, JSON.stringify(result.data));
  return result.data;
}

function refusal(result, expected, code, message) {
  const { error } = status(result, expected);
  assert.equal(error.code, code);
  if (message) assert.equal(error.message, message);
  assert.ok(!JSON.stringify(error).includes(privateNote));
  return error.fields;
}

function expectedCv(result, bytes) {
  assert.deepEqual(status(result, 200), bytes);
  assert.equal(result.headers.get('content-type'), 'application/pdf');
  assert.equal(result.headers.get('x-content-type-options'), 'nosniff');
}

test('S4 Executive review list is a safe summary and private detail is restricted', async (t) => {
  const { request } = await scenario(t);
  const { applications } = status(await request(list), 200);
  assert.deepEqual(applications.map(({ id, applicant, position, status: state }) => [id, applicant.id, position.id, state]), [
    ['A01', 'studentA', 'content-member', 'submitted'], ['A02', 'studentA', 'communications-member', 'submitted'],
    ['A03', 'studentB', 'design-member', 'rejected'],
  ]);
  for (const row of applications) {
    assert.deepEqual(Object.keys(row).sort(), ['applicant', 'id', 'position', 'status', 'submittedAt']);
    assert.deepEqual(Object.keys(row.applicant).sort(), ['fullName', 'id']);
  }
  const { application } = status(await request(detail('A01')), 200);
  assert.equal(application.reviewerNotes, privateNote);
  assert.deepEqual(application.cv, { id: 'cv-A01', fileName: 'CV_StudentA_A01.pdf', mimeType: 'application/pdf', sizeBytes: 1024 });
  for (const field of ['interview', 'assessment', 'result', 'draftResult']) assert.equal(application[field], null);
  for (const path of [list, detail('A01')]) {
    refusal(await request(path, { as: null }), 401, 'UNAUTHORIZED');
    for (const as of ['studentA', 'studentB', 'int-content', 'int-comms']) refusal(await request(path, { as }), 403, 'FORBIDDEN');
  }
  refusal(await request('/api/campaigns/CF-9999/applications'), 404, 'NOT_FOUND', 'Campaign not found.');
  refusal(await request(detail('A99')), 404, 'NOT_FOUND', 'Application not found.');
});

test('R4 switching A01 screening status or clearing its note preserves the A02 application', async (t) => {
  const { request } = await scenario(t);
  const before = status(await request(detail('A02')), 200);
  const patch = (body) => request(review('A01'), { method: 'PATCH', body });
  const shortlist = status(await patch({ status: 'shortlisted' }), 200);
  assert.equal(shortlist.application.status, 'shortlisted');
  assert.equal(shortlist.application.reviewerNotes, privateNote);
  const cleared = status(await patch({ reviewerNotes: '' }), 200);
  assert.deepEqual(cleared.application, { ...shortlist.application, reviewerNotes: '' });
  assert.deepEqual(status(await patch({ reviewerNotes: '' }), 200), cleared);
  assert.deepEqual(status(await request(detail('A01')), 200), cleared);
  assert.deepEqual(status(await request(detail('A02')), 200), before);
});

test('S1 malformed screening updates cannot change identity, position, status or notes', async (t) => {
  const { request } = await scenario(t);
  const before = status(await request(review('A01'), { method: 'PATCH', body: { reviewerNotes: privateNote } }), 200);
  for (const body of [{}, { status: 'submitted' }, { reviewerNotes: 5 }, { status: 'shortlisted', applicantId: 'studentB' },
    { reviewerNotes: '', positionId: 'design-member' }]) {
    refusal(await request(review('A01'), { method: 'PATCH', body }), 400, 'VALIDATION_ERROR');
    assert.deepEqual(status(await request(detail('A01')), 200), before);
  }
  for (const as of [null, 'studentA', 'int-content']) {
    refusal(await request(review('A01'), { as, method: 'PATCH', body: { status: 'rejected' } }), as ? 403 : 401,
      as ? 'FORBIDDEN' : 'UNAUTHORIZED');
  }
  refusal(await request(review('A99'), { method: 'PATCH', body: { status: 'rejected' } }), 404, 'NOT_FOUND');
  assert.deepEqual(status(await request(detail('A01')), 200), before);
});

test('R4 re-screening removes only the affected draft placement and leaves siblings unchanged', async (t) => {
  const { db, query, request, draft } = await scenario(t);
  await draft();
  const assignments = async () => (await query(`SELECT application_id, interviewer_id, room_id, slot_id
    FROM ${db}.schedule_assignments WHERE campaign_id = $1 ORDER BY application_id`, [campaign])).rows;
  const before = await assignments();
  assert.equal(before.length, 2);
  const other = status(await request(detail('A02')), 200);
  const { application } = status(await request(review('A01'), { method: 'PATCH', body: { status: 'rejected' } }), 200);
  assert.equal(application.status, 'rejected');
  assert.deepEqual(await assignments(), [before[1]]);
  assert.deepEqual(status(await request(detail('A02')), 200), other);
  status(await request(review('A01'), { method: 'PATCH', body: { status: 'shortlisted' } }), 200);
  assert.deepEqual(await assignments(), [{ application_id: 'A01', interviewer_id: null, room_id: null, slot_id: null }, before[1]]);
});

test('R7 confirmed screening stays readable but rejects changes without removing the interview', async (t) => {
  const { db, query, request, draft, confirm } = await scenario(t);
  status(await request(review('A01'), { method: 'PATCH', body: { reviewerNotes: privateNote } }), 200);
  await draft();
  await confirm();
  const before = status(await request(detail('A01')), 200);
  assert.equal(before.application.interview?.id, 'I01');
  refusal(await request(review('A01'), { method: 'PATCH', body: { status: 'rejected', reviewerNotes: '' } }), 409, 'CAMPAIGN_LOCKED');
  assert.deepEqual(status(await request(detail('A01')), 200), before);
  const { rows } = await query(`SELECT id FROM ${db}.interviews WHERE application_id = $1`, ['A01']);
  assert.deepEqual(rows, [{ id: 'I01' }]);
});

test('S4 CV reads return the exact PDF only to Executive, owner or confirmed assigned interviewer', async (t) => {
  const { request, draft, confirm, pdfPath } = await scenario(t);
  const a01 = await readFile(pdfPath('A01'));
  const a02 = await readFile(pdfPath('A02'));
  assert.equal(a01.subarray(0, 5).toString(), '%PDF-');
  assert.notDeepEqual(a01, a02);
  expectedCv(await request(cv('A01')), a01);
  expectedCv(await request(cv('A01'), { as: 'studentA' }), a01);
  refusal(await request(cv('A01'), { as: null }), 401, 'UNAUTHORIZED');
  refusal(await request(cv('A01'), { as: 'studentB' }), 404, 'NOT_FOUND', 'CV not found.');
  await draft();
  refusal(await request(cv('A01'), { as: 'int-content' }), 404, 'NOT_FOUND', 'CV not found.');
  await confirm();
  expectedCv(await request(cv('A01'), { as: 'int-content' }), a01);
  expectedCv(await request(cv('A02'), { as: 'int-comms' }), a02);
  for (const [id, as] of [['A01', 'int-comms'], ['A02', 'int-content'], ['A99', 'int-content'], ['A01', 'studentB']]) {
    refusal(await request(cv(id), { as }), 404, 'NOT_FOUND', 'CV not found.');
  }
});

test('S4 a missing private CV file returns the same generic refusal as a missing application', async (t) => {
  const { request, pdfPath } = await scenario(t);
  expectedCv(await request(cv('A01')), await readFile(pdfPath('A01')));
  const missing = await request(cv('A99'));
  refusal(missing, 404, 'NOT_FOUND', 'CV not found.');
  await unlink(pdfPath('A01'));
  const unavailable = await request(cv('A01'));
  refusal(unavailable, 404, 'NOT_FOUND', 'CV not found.');
  assert.deepEqual(unavailable.data, missing.data);
});
