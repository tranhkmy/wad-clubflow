import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import jwt from 'jsonwebtoken';
import { createFixture, demoAccounts } from '../test-support/fixture.mjs';

const contract = JSON.parse(await readFile(new URL('./fixtures/campaign-contract.json', import.meta.url), 'utf8'));
const id = contract.published.campaign.id;
const current = '/api/campaigns/current';
const detail = '/api/campaigns/' + id;
const publish = detail + '/publish';
const copy = (value) => structuredClone(value);

async function scenario(t) {
  const fixture = await createFixture();
  t.after(() => fixture.dispose());
  const tokens = new Map();
  async function tokenFor(accountId) {
    if (!tokens.has(accountId)) {
      const account = demoAccounts.find((row) => row.id === accountId);
      const result = await fixture.login({ email: account.email, password: account.password });
      assert.equal(result.response.status, 200, 'the existing login positive control must succeed');
      tokens.set(accountId, result.body.token);
    }
    return tokens.get(accountId);
  }
  async function request(method, route, { account, token, body, raw } = {}) {
    const bearer = token ?? (account ? await tokenFor(account) : undefined);
    const headers = bearer === undefined ? {} : { Authorization: 'Bearer ' + bearer };
    if (body !== undefined || raw !== undefined) headers['Content-Type'] = 'application/json';
    const response = await fetch(fixture.base + route, {
      method, headers, body: raw ?? (body === undefined ? undefined : JSON.stringify(body)),
    });
    return { status: response.status, body: await response.json() };
  }
  return { ...fixture, request, tokenFor };
}

function error(result, status, code, message) {
  assert.equal(result.status, status);
  assert.deepEqual(Object.keys(result.body), ['error']);
  assert.deepEqual(Object.keys(result.body.error).sort(), ['code', 'fields', 'message']);
  assert.equal(result.body.error.code, code);
  assert.equal(result.body.error.message, message);
  assert.ok(result.body.error.fields && typeof result.body.error.fields === 'object');
  assert.equal(Array.isArray(result.body.error.fields), false);
  return result.body.error.fields;
}
function invalid(result, field) {
  const fields = error(result, 400, 'VALIDATION_ERROR', 'Correct the highlighted fields.');
  assert.ok(Object.keys(fields).length > 0);
  if (field) assert.equal(typeof fields[field], 'string', 'field-specific validation: ' + field);
}
function missing(result) {
  error(result, 404, 'NOT_FOUND', 'Campaign not found.');
  assert.deepEqual(result.body.error.fields, {});
}
async function allowedRead(f) {
  const result = await f.request('GET', detail, { account: 'exec' });
  assert.equal(result.status, 200, 'a permitted campaign read must succeed before negative probes');
  return result.body;
}
async function saved(f, body) {
  const result = await f.request('PUT', current, { account: 'exec', body });
  assert.equal(result.status, 200, 'a permitted draft save must succeed');
  assert.equal(result.body.campaign.status, 'draft');
  return result.body;
}
async function published(f) {
  const result = await f.request('POST', publish, { account: 'exec' });
  assert.equal(result.status, 200, 'a permitted complete publication must succeed');
  assert.equal(result.body.campaign.status, 'published');
  return result.body;
}

async function references(f) {
  const schema = '"' + f.schemaName + '"';
  return {
    applications: (await f.database.query('SELECT id,campaign_id,applicant_id,position_id,status,reviewer_notes FROM ' + schema + '.applications ORDER BY id')).rows,
    setup: (await f.database.query('SELECT * FROM ' + schema + '.interview_setups ORDER BY campaign_id')).rows,
    slots: (await f.database.query('SELECT * FROM ' + schema + '.slots ORDER BY id')).rows,
    availability: (await f.database.query('SELECT * FROM ' + schema + '.application_availability ORDER BY application_id,slot_id')).rows,
  };
}

test('R1 public and Executive reads match the contract without private data', async (t) => {
  const f = await scenario(t);
  const visitor = await f.request('GET', current);
  assert.equal(visitor.status, 200);
  assert.deepEqual(visitor.body, contract.published);
  assert.deepEqual(await allowedRead(f), contract.published);
  for (const account of ['studentA', 'studentB', 'int-content', 'int-comms']) {
    const result = await f.request('GET', current, { account });
    assert.equal(result.status, 200);
    assert.deepEqual(result.body, contract.published);
  }
  assert.ok(!JSON.stringify(visitor.body).includes('Relevant writing experience.'));
});

test('R1 incomplete publication returns exact field errors and preserves the saved draft', async (t) => {
  const f = await scenario(t);
  await allowedRead(f);
  const draft = await saved(f, copy(contract.incompleteDraft));
  const rejected = await f.request('POST', publish, { account: 'exec' });
  assert.equal(rejected.status, 400);
  assert.deepEqual(rejected.body, contract.publicationError);
  assert.deepEqual(await allowedRead(f), draft);
  const row = (await f.database.query('SELECT status,name FROM "' + f.schemaName + '".campaigns WHERE id=$1', [id])).rows[0];
  assert.deepEqual(row, { status: 'draft', name: '' });
  await saved(f, copy(contract.completeDraft));
  assert.deepEqual(await published(f), contract.published);
});

test('R1 saving and publishing changes public visibility while preserving existing references', async (t) => {
  const f = await scenario(t);
  await allowedRead(f);
  const before = await references(f);
  const draft = await saved(f, copy(contract.completeDraft));
  assert.deepEqual(draft, {
    ...copy(contract.published),
    campaign: { ...copy(contract.published.campaign), status: 'draft', acceptingApplications: false },
  });
  missing(await f.request('GET', current));
  for (const account of ['studentA', 'int-content']) missing(await f.request('GET', current, { account }));
  assert.deepEqual((await f.request('GET', current, { account: 'exec' })).body, draft);
  assert.deepEqual(await published(f), contract.published);
  assert.deepEqual((await f.request('GET', current)).body, contract.published);
  assert.deepEqual(await references(f), before);
});

test('R1 all missing publication fields are reported while an incomplete draft remains editable', async (t) => {
  const f = await scenario(t);
  await allowedRead(f);
  const input = copy(contract.completeDraft);
  input.name = ''; input.description = ''; input.instructions = '';
  input.opensAt = null; input.closesAt = null;
  input.departments[0].name = '';
  Object.assign(input.departments[0].positions[0], { title: '', description: '', requirements: '', quota: null });
  const draft = await saved(f, input);
  const refusal = await f.request('POST', publish, { account: 'exec' });
  invalid(refusal);
  for (const field of [
    'name', 'description', 'instructions', 'opensAt', 'closesAt', 'departments.0.name',
    'departments.0.positions.0.title', 'departments.0.positions.0.description',
    'departments.0.positions.0.requirements', 'departments.0.positions.0.quota',
  ]) assert.equal(typeof refusal.body.error.fields[field], 'string', field);
  assert.deepEqual(await allowedRead(f), draft);
  await saved(f, copy(contract.completeDraft));
  await published(f);
});

test('R1 invalid dates and quota types are refused at save without modifying the last draft', async (t) => {
  const f = await scenario(t);
  await allowedRead(f);
  const baseline = await saved(f, copy(contract.completeDraft));
  const variants = [
    [(body) => { body.closesAt = '2026-11-19T18:00:00+07:00'; }, 'closesAt'],
    [(body) => { body.opensAt = '2026-02-30T09:00:00+07:00'; }, 'opensAt'],
    [(body) => { body.opensAt = '2026-11-20T00:00:00'; }, 'opensAt'],
  ];
  for (const quota of [0, -1, 1.5, '3', { $ne: null }]) {
    variants.push([(body) => { body.departments[0].positions[0].quota = quota; }, 'departments.0.positions.0.quota']);
  }
  for (const [change, field] of variants) {
    const body = copy(contract.completeDraft); change(body);
    invalid(await f.request('PUT', current, { account: 'exec', body }), field);
    assert.deepEqual(await allowedRead(f), baseline);
  }
  await published(f);
});

test('R1 draft saves validate required keys identity and unknown or duplicate fields atomically', async (t) => {
  const f = await scenario(t);
  await allowedRead(f);
  const baseline = await saved(f, copy(contract.completeDraft));
  const variants = [
    [(body) => { delete body.name; }, 'name'],
    [(body) => { body.hostClubId = 'club-not-found'; }, 'hostClubId'],
    [(body) => { body.scheduleConfirmed = true; }, 'scheduleConfirmed'],
    [(body) => { body.departments = { $ne: null }; }, 'departments'],
    [(body) => { body.departments[0].positions[0].role = 'executive'; }, 'departments.0.positions.0.role'],
    [(body) => { body.departments[1].id = body.departments[0].id; }, 'departments.1.id'],
    [(body) => { body.departments[0].id = 'dept-not-found'; }, 'departments.0.id'],
  ];
  for (const [change, field] of variants) {
    const body = copy(contract.completeDraft); change(body);
    invalid(await f.request('PUT', current, { account: 'exec', body }), field);
    assert.deepEqual(await allowedRead(f), baseline);
  }
  for (const removeReference of [
    (body) => { body.departments[0].positions = []; },
    (body) => { body.departments = body.departments.slice(1); },
  ]) {
    const body = copy(contract.completeDraft); removeReference(body);
    const refusal = await f.request('PUT', current, { account: 'exec', body });
    invalid(refusal);
    assert.ok(Object.keys(refusal.body.error.fields).some((field) => field === 'departments' || field.startsWith('departments.')));
    assert.deepEqual(await allowedRead(f), baseline);
  }
  await published(f);
});

test('R1 new department and position IDs are server generated stable and preserve seeded applications', async (t) => {
  const f = await scenario(t);
  await allowedRead(f);
  const before = await references(f);
  const input = copy(contract.completeDraft);
  input.departments.push({
    id: null, name: 'Events',
    positions: [{ id: null, title: 'Event Member', quota: 1, description: 'Coordinate club events.', requirements: 'Describe your experience.' }],
  });
  const first = await saved(f, input);
  assert.equal(first.campaign.departments.length, input.departments.length);
  assert.deepEqual(first.campaign.departments.slice(0, 3), contract.completeDraft.departments);
  const added = first.campaign.departments.find((row) => row.name === 'Events');
  assert.ok(added && typeof added.id === 'string' && added.id.length > 0);
  assert.equal(typeof added.positions[0].id, 'string');
  assert.ok(added.positions[0].id.length > 0);
  const again = await saved(f, { ...input, departments: copy(first.campaign.departments) });
  assert.deepEqual(again, first);
  const result = await published(f);
  assert.deepEqual(result.campaign.departments, first.campaign.departments);
  assert.deepEqual(await references(f), before);
});

test('R1 a no-campaign initial fixture supports 201 creation then stable 200 draft updates', async (t) => {
  const f = await scenario(t);
  // This is the separate initial no-campaign fixture explicitly allowed by 02.
  // It is not an API transition, production reset route, or a change to seed.
  await f.database.query('TRUNCATE "' + f.schemaName + '".campaigns CASCADE');
  missing(await f.request('GET', current));
  const input = copy(contract.completeDraft);
  for (const department of input.departments) {
    department.id = null;
    for (const position of department.positions) position.id = null;
  }
  const created = await f.request('PUT', current, { account: 'exec', body: input });
  assert.equal(created.status, 201);
  const campaign = created.body.campaign;
  assert.ok(typeof campaign.id === 'string' && campaign.id.length > 0);
  assert.equal(campaign.status, 'draft');
  assert.equal(campaign.acceptingApplications, false);
  assert.equal(campaign.scheduleConfirmed, false);
  assert.equal(campaign.hostClub.id, input.hostClubId);
  assert.equal(created.body.serverTime, contract.published.serverTime);
  for (const department of campaign.departments) {
    assert.equal(typeof department.id, 'string');
    assert.ok(department.id.length > 0);
    for (const position of department.positions) assert.ok(typeof position.id === 'string' && position.id.length > 0);
  }
  const updated = await saved(f, { ...input, departments: copy(campaign.departments) });
  assert.equal(updated.campaign.id, campaign.id);
  const result = await f.request('POST', '/api/campaigns/' + encodeURIComponent(campaign.id) + '/publish', { account: 'exec' });
  assert.equal(result.status, 200);
  assert.equal(result.body.campaign.status, 'published');
  const count = (await f.database.query('SELECT count(*) AS n FROM "' + f.schemaName + '".campaigns WHERE is_current')).rows[0];
  assert.equal(Number(count.n), 1);
});

test('S4 campaign administration refuses absent invalid and wrong-role tokens after allowed controls', async (t) => {
  const f = await scenario(t);
  await allowedRead(f);
  const baseline = await saved(f, copy(contract.completeDraft));
  const studentToken = await f.tokenFor('studentA');
  const [header, payload, signature] = studentToken.split('.');
  const altered = { ...JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')), role: 'executive' };
  const tampered = header + '.' + Buffer.from(JSON.stringify(altered)).toString('base64url') + '.' + signature;
  const now = Math.floor(Date.now() / 1000);
  const expired = jwt.sign({ sub: 'exec', role: 'executive', iat: now - 3600, exp: now - 60 },
    f.config.jwtSecret, { algorithm: 'HS256' });
  const actions = [
    ['GET', detail, undefined],
    ['PUT', current, copy(contract.completeDraft)],
    ['POST', publish, undefined],
  ];
  for (const [method, route, body] of actions) {
    error(await f.request(method, route, { body }), 401, 'UNAUTHORIZED', 'Sign in to continue.');
    for (const token of ['invalid-token', tampered, expired]) {
      error(await f.request(method, route, { token, body }), 401, 'UNAUTHORIZED', 'Sign in to continue.');
    }
    for (const account of ['studentA', 'studentB', 'int-content', 'int-comms']) {
      error(await f.request(method, route, { account, body }), 403, 'FORBIDDEN', 'This action is not available for your role.');
    }
  }
  assert.deepEqual(await allowedRead(f), baseline);
  error(await f.request('GET', current, { token: 'invalid-token' }), 401, 'UNAUTHORIZED', 'Sign in to continue.');
  await published(f);
  assert.equal((await f.request('GET', current)).status, 200);
});

test('S1 unsupported campaign query input and injection IDs cannot leak or mutate data', async (t) => {
  const f = await scenario(t);
  assert.equal((await f.request('GET', current)).status, 200);
  await allowedRead(f);
  const baseline = await saved(f, copy(contract.completeDraft));
  for (const attack of ["' OR '1'='1", "'; DROP TABLE users; --", '{"$ne":null}']) {
    const escaped = encodeURIComponent(attack);
    missing(await f.request('GET', '/api/campaigns/' + escaped, { account: 'exec' }));
    missing(await f.request('POST', '/api/campaigns/' + escaped + '/publish', { account: 'exec' }));
    invalid(await f.request('GET', current + '?search=' + escaped, { account: 'exec' }));
  }
  for (const [method, route, body] of [
    ['GET', detail, undefined], ['PUT', current, copy(contract.completeDraft)], ['POST', publish, undefined],
  ]) invalid(await f.request(method, route + '?sort%5B%24ne%5D=null', { account: 'exec', body }));
  assert.deepEqual(await allowedRead(f), baseline);
  const count = (await f.database.query('SELECT count(*) AS n FROM "' + f.schemaName + '".users')).rows[0];
  assert.equal(Number(count.n), 5);
  await published(f);
});

test('R1 malformed JSON and unexpected publication body cannot replace the saved draft', async (t) => {
  const f = await scenario(t);
  await allowedRead(f);
  const baseline = await saved(f, copy(contract.completeDraft));
  invalid(await f.request('PUT', current, { account: 'exec', raw: '{"name":' }), 'body');
  invalid(await f.request('POST', publish, { account: 'exec', raw: '{"name":' }), 'body');
  invalid(await f.request('POST', publish, { account: 'exec', body: { name: 'Unstored replacement' } }));
  assert.deepEqual(await allowedRead(f), baseline);
  await published(f);
});

test('R1 unknown campaign reads and publication use the same generic 404 after success', async (t) => {
  const f = await scenario(t);
  await allowedRead(f);
  await saved(f, copy(contract.completeDraft));
  await published(f);
  missing(await f.request('GET', '/api/campaigns/CF-9999', { account: 'exec' }));
  missing(await f.request('POST', '/api/campaigns/CF-9999/publish', { account: 'exec' }));
  assert.deepEqual(await allowedRead(f), contract.published);
});

test('R1 persisted closure and clock remain authoritative when an unconfirmed campaign is edited', async (t) => {
  const f = await scenario(t);
  await allowedRead(f);
  const schema = '"' + f.schemaName + '"';
  // A consistent closed/draft-schedule initial state, not proof of generation.
  await f.database.transaction(async (tx) => {
    await tx.query('UPDATE ' + schema + '.campaigns SET applications_closed=true WHERE id=$1', [id]);
    await tx.query('UPDATE ' + schema + '.workflow_state SET current_at=$1,phase=$2 WHERE campaign_id=$3',
      ['2026-11-30T18:00:00+07:00', 'closed', id]);
    await tx.query('INSERT INTO ' + schema + '.schedules (campaign_id,state) VALUES ($1,$2)', [id, 'draft']);
  });
  f.config.appToday = '2030-01-01T09:00:00+07:00';
  const closed = await allowedRead(f);
  assert.equal(closed.serverTime, '2026-11-30T18:00:00+07:00');
  assert.equal(closed.campaign.acceptingApplications, false);
  await saved(f, copy(contract.completeDraft));
  const result = await published(f);
  assert.equal(result.campaign.acceptingApplications, false);
  assert.equal(result.serverTime, closed.serverTime);
});

test('R7 prepared confirmed-state fixture keeps campaign reads available and refuses both mutations', async (t) => {
  const f = await scenario(t);
  await allowedRead(f);
  await saved(f, copy(contract.completeDraft));
  await published(f);
  const schema = '"' + f.schemaName + '"';
  // Initial fixture only: full confirmation gates must later be proven via My's API.
  await f.database.transaction(async (tx) => {
    await tx.query('UPDATE ' + schema + '.applications SET status=$1 WHERE id=ANY($2::text[])', ['shortlisted', ['A01', 'A02']]);
    await tx.query('UPDATE ' + schema + '.campaigns SET applications_closed=true WHERE id=$1', [id]);
    await tx.query('UPDATE ' + schema + '.workflow_state SET current_at=$1,phase=$2 WHERE campaign_id=$3',
      ['2026-12-01T10:00:00+07:00', 'interviews_complete', id]);
    await tx.query('INSERT INTO ' + schema + '.schedules (campaign_id,state,confirmed_at) VALUES ($1,$2,$3)',
      [id, 'confirmed', '2026-11-30T18:00:00+07:00']);
    for (const [app, interviewer, slot, interview, start, end] of [
      ['A01', 'int-content', 'slot-0900', 'I01', '09:00', '09:20'],
      ['A02', 'int-comms', 'slot-0920', 'I02', '09:20', '09:40'],
    ]) {
      await tx.query('INSERT INTO ' + schema + '.schedule_assignments (campaign_id,application_id,interviewer_id,room_id,slot_id) VALUES ($1,$2,$3,$4,$5)',
        [id, app, interviewer, 'R01', slot]);
      await tx.query('INSERT INTO ' + schema + '.interviews (id,campaign_id,application_id,interviewer_id,room_id,slot_id,starts_at,ends_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
        [interview, id, app, interviewer, 'R01', slot, '2026-12-01T' + start + ':00+07:00', '2026-12-01T' + end + ':00+07:00']);
    }
  });
  const before = await allowedRead(f);
  const rename = { ...copy(contract.completeDraft), hostClubName: 'Locked rename' };
  const refused = await f.request('PUT', current, { account: 'exec', body: rename });
  assert.equal(refused.status, 409);
  assert.equal(refused.body.error.code, 'CAMPAIGN_LOCKED');
  assert.equal(before.campaign.scheduleConfirmed, true);
  assert.equal(before.campaign.acceptingApplications, false);
  for (const [method, route, body] of [['PUT', current, copy(contract.completeDraft)], ['POST', publish, undefined]]) {
    const result = await f.request(method, route, { account: 'exec', body });
    error(result, 409, 'CAMPAIGN_LOCKED', 'This campaign is read-only after schedule confirmation.');
    assert.deepEqual(result.body.error.fields, {});
  }
  assert.deepEqual(await allowedRead(f), before);
});

test('Executive renames the same club, preserves it on legacy saves and publishes the new name', async (t) => {
  const f = await scenario(t);
  const body = { ...copy(contract.completeDraft), hostClubName: '  Makers & Media  ' };
  const expected = { id: body.hostClubId, name: 'Makers & Media' };
  assert.deepEqual((await saved(f, body)).campaign.hostClub, expected);
  assert.deepEqual((await allowedRead(f)).campaign.hostClub, expected);
  assert.deepEqual((await saved(f, copy(contract.completeDraft))).campaign.hostClub, expected);
  await published(f);
  assert.deepEqual((await f.request('GET', current)).body.campaign.hostClub, expected);
});

test('Invalid, unauthorized and failed saves cannot rename the club', async (t) => {
  const f = await scenario(t);
  const before = await allowedRead(f);
  const body = { ...copy(contract.completeDraft), hostClubName: 'Other name' };
  for (const hostClubName of ['   ', null, 123]) {
    invalid(await f.request('PUT', current, { account: 'exec', body: { ...body, hostClubName } }), 'hostClubName');
  }
  assert.equal((await f.request('PUT', current, { account: 'studentB', body })).status, 403);
  body.departments[0].id = 'unknown-department';
  invalid(await f.request('PUT', current, { account: 'exec', body }));
  assert.deepEqual(await allowedRead(f), before);
});
