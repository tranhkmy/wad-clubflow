import assert from 'node:assert/strict';
import test from 'node:test';
import { schemaIdentifier } from '../src/db/namespace.mjs';
import { createFixture, demoAccounts } from '../test-support/fixture.mjs';

const campaign = 'CF-2026-01';
const resource = (id, name) => `/api/campaigns/${encodeURIComponent(id)}/${name}`;
const setupPath = resource(campaign, 'interview-setup');
const slotsPath = resource(campaign, 'interview-slots');
const canonicalSlots = [
  { id: 'slot-0900', startsAt: '2026-12-01T09:00:00+07:00', endsAt: '2026-12-01T09:20:00+07:00' },
  { id: 'slot-0920', startsAt: '2026-12-01T09:20:00+07:00', endsAt: '2026-12-01T09:40:00+07:00' },
  { id: 'slot-0940', startsAt: '2026-12-01T09:40:00+07:00', endsAt: '2026-12-01T10:00:00+07:00' },
];

function setupInput() {
  return {
    interviewDate: '2026-12-01', windowStart: '09:00', windowEnd: '10:00', slotDurationMinutes: 20,
    selectedRoomIds: ['R01', 'R02'],
    interviewerAssignments: [
      { interviewerId: 'int-content', positionIds: ['content-member', 'design-member'], availabilitySlotIds: canonicalSlots.map(({ id }) => id) },
      { interviewerId: 'int-comms', positionIds: ['communications-member'], availabilitySlotIds: canonicalSlots.map(({ id }) => id) },
    ],
  };
}

async function scenario(t) {
  // Exercise production route registration using the existing isolated server/DB harness.
  const fixture = await createFixture();
  t.after(fixture.dispose);
  const tokens = new Map();
  const db = schemaIdentifier(fixture.schemaName);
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
  return { db, query: fixture.database.query, request };
}

function response(result, status) {
  assert.equal(result.status, status, JSON.stringify(result.body));
  return result.body;
}

function refusal(result, status, code) {
  const { error } = response(result, status);
  assert.equal(error.code, code);
  return error.fields;
}

test('S4 interview setup GET and PUT require an Executive and hide unknown campaigns', async (t) => {
  const { request } = await scenario(t);
  const { setup } = response(await request(setupPath), 200);
  assert.equal(setup.campaignId, campaign);
  assert.equal(setup.readOnly, false);
  assert.deepEqual(setup.slots, canonicalSlots);
  assert.deepEqual(response(await request(setupPath, { method: 'PUT', body: setupInput() }), 200), { setup });
  for (const method of ['GET', 'PUT']) {
    const body = method === 'PUT' ? setupInput() : undefined;
    refusal(await request(setupPath, { as: null, method, body }), 401, 'UNAUTHORIZED');
    for (const as of ['studentA', 'int-content']) {
      refusal(await request(setupPath, { as, method, body }), 403, 'FORBIDDEN');
    }
    refusal(await request(resource('CF-9999', 'interview-setup'), { method, body }), 404, 'NOT_FOUND');
  }
});

test('S4 applicant slot listing contains only slots and hides missing or unpublished campaigns', async (t) => {
  const { db, query, request } = await scenario(t);
  assert.deepEqual(response(await request(slotsPath, { as: 'studentA' }), 200), { slots: canonicalSlots });
  refusal(await request(slotsPath, { as: null }), 401, 'UNAUTHORIZED');
  for (const as of ['exec', 'int-content']) {
    refusal(await request(slotsPath, { as }), 403, 'FORBIDDEN');
  }
  const missing = await request(resource('CF-9999', 'interview-slots'), { as: 'studentA' });
  refusal(missing, 404, 'NOT_FOUND');
  await query(`UPDATE ${db}.campaigns SET status = 'draft' WHERE id = $1`, [campaign]);
  assert.deepEqual(await request(slotsPath, { as: 'studentA' }), missing);
  response(await request(setupPath), 200);
});

test('R5 unconfigured campaign has typed setup and can save canonical shared slots', async (t) => {
  const { db, query, request } = await scenario(t);
  const id = 'CF-UNCONFIGURED';
  await query(`INSERT INTO ${db}.campaigns (id, club_id, status, closes_at)
    SELECT $1, club_id, 'published', closes_at FROM ${db}.campaigns WHERE id = $2`, [id, campaign]);
  const path = resource(id, 'interview-setup');
  const list = resource(id, 'interview-slots');
  const { setup } = response(await request(path), 200);
  assert.equal(setup.campaignId, id);
  for (const field of ['interviewDate', 'windowStart', 'windowEnd', 'slotDurationMinutes']) assert.equal(setup[field], null);
  assert.equal(setup.readOnly, false);
  assert.deepEqual(setup.selectedRoomIds, []);
  assert.deepEqual(setup.slots, []);
  assert.deepEqual(response(await request(list, { as: 'studentA' }), 200), { slots: [] });

  const input = { ...setupInput(), slotDurationMinutes: 15, windowEnd: '09:35', selectedRoomIds: ['R02'], interviewerAssignments: [] };
  const saved = response(await request(path, { method: 'PUT', body: input }), 200);
  assert.deepEqual(saved.setup.selectedRoomIds, ['R02']);
  assert.deepEqual(saved.setup.slots, [
    { id: 'slot-0900', startsAt: '2026-12-01T09:00:00+07:00', endsAt: '2026-12-01T09:15:00+07:00' },
    { id: 'slot-0915', startsAt: '2026-12-01T09:15:00+07:00', endsAt: '2026-12-01T09:30:00+07:00' },
  ]);
  assert.deepEqual(saved.setup.availableRooms.find(({ id: roomId }) => roomId === 'R02').availabilitySlotIds, ['slot-0900', 'slot-0915']);
  assert.deepEqual(response(await request(path), 200), saved);
  assert.deepEqual(response(await request(list, { as: 'studentB' }), 200), { slots: saved.setup.slots });
});

test('S1 setup PUT validates strict types and campaign references without storing refused data', async (t) => {
  const { request } = await scenario(t);
  const before = response(await request(setupPath, { method: 'PUT', body: setupInput() }), 200);
  for (const [input, fields] of [
    [[], ['body']],
    [{ ...setupInput(), interviewDate: '2026-02-30', windowStart: '9am', slotDurationMinutes: '20', selectedRoomIds: ['R01', 'R01'] },
      ['interviewDate', 'windowStart', 'slotDurationMinutes', 'selectedRoomIds']],
    [{ ...setupInput(), windowEnd: '08:00', selectedRoomIds: ['Room 99'] }, ['windowEnd', 'selectedRoomIds']],
    [{ ...setupInput(), interviewerAssignments: [{ interviewerId: 'studentA', positionIds: ['outside-position'], availabilitySlotIds: ['slot-0000'] }] },
      ['interviewerAssignments.0.interviewerId', 'interviewerAssignments.0.positionIds', 'interviewerAssignments.0.availabilitySlotIds']],
  ]) {
    const problems = refusal(await request(setupPath, { method: 'PUT', body: input }), 400, 'VALIDATION_ERROR');
    assert.deepEqual(Object.keys(problems).sort(), [...fields].sort());
    assert.deepEqual(response(await request(setupPath), 200), before);
  }
});

test('R7 setup rejects changes to an applicant-referenced slot even when its ID survives', async (t) => {
  const { db, query, request } = await scenario(t);
  const before = response(await request(setupPath, { method: 'PUT', body: setupInput() }), 200);
  const input = { ...setupInput(), interviewDate: '2026-12-02' };
  refusal(await request(setupPath, { method: 'PUT', body: input }), 409, 'CONFLICT');
  assert.deepEqual(response(await request(setupPath), 200), before);
  const { rows } = await query(`SELECT slot_id FROM ${db}.application_availability WHERE application_id = $1 ORDER BY slot_id`, ['A01']);
  assert.deepEqual(rows.map(({ slot_id }) => slot_id), ['slot-0900', 'slot-0920']);
});

test('R7 setup cannot remove a slot used only by a draft schedule', async (t) => {
  const { db, query, request } = await scenario(t);
  const before = response(await request(setupPath, { method: 'PUT', body: setupInput() }), 200);
  await query(`UPDATE ${db}.applications SET status = 'shortlisted' WHERE id = $1`, ['A01']);
  await query(`INSERT INTO ${db}.schedules (campaign_id) VALUES ($1)`, [campaign]);
  await query(`INSERT INTO ${db}.schedule_assignments (campaign_id, application_id, interviewer_id, room_id, slot_id)
    VALUES ($1, $2, $3, $4, $5)`, [campaign, 'A01', 'int-content', 'R01', 'slot-0940']);
  const input = setupInput();
  input.windowEnd = '09:40';
  for (const assignment of input.interviewerAssignments) assignment.availabilitySlotIds.pop();
  refusal(await request(setupPath, { method: 'PUT', body: input }), 409, 'CONFLICT');
  assert.deepEqual(response(await request(setupPath), 200), before);
  const { rows } = await query(`SELECT slot_id FROM ${db}.schedule_assignments WHERE campaign_id = $1`, [campaign]);
  assert.deepEqual(rows, [{ slot_id: 'slot-0940' }]);
});

test('R7 confirmed campaign setup stays readable but rejects even an identical write', async (t) => {
  const { db, query, request } = await scenario(t);
  const before = response(await request(setupPath, { method: 'PUT', body: setupInput() }), 200);
  // P11 will verify the actual confirmation API pathway; this pins P07 to persisted state.
  await query(`INSERT INTO ${db}.schedules (campaign_id, state, confirmed_at) VALUES ($1, 'confirmed', $2)`,
    [campaign, '2026-11-30T18:00:00+07:00']);
  const locked = { setup: { ...before.setup, readOnly: true } };
  assert.deepEqual(response(await request(setupPath), 200), locked);
  refusal(await request(setupPath, { method: 'PUT', body: setupInput() }), 409, 'CAMPAIGN_LOCKED');
  assert.deepEqual(response(await request(setupPath), 200), locked);
});
