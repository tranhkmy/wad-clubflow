import { syntheticPdf } from '../db/synthetic-pdf.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { withScheduling, campaign, schedule } from '../test-support/scheduling.mjs';
import { demoAccounts } from '../test-support/fixture.mjs';

const archive = campaign + '/archive';
const history = '/api/campaigns';
const current = history + '/current';

test('S4 only executives may read campaign history or start a new season', async (t) => {
  const f = await withScheduling(t);
  for (const [token, status] of [
    [null, 401],
    [f.applicant, 403],
    [f.interviewer, 403],
  ]) {
    assert.equal((await f.request(history, 'GET', undefined, token)).status, status);
    assert.equal((await f.request(archive, 'POST', undefined, token)).status, status);
  }
  assert.deepEqual(await f.request(history), { status: 200, body: { campaigns: [] } });
  assert.equal((await f.request(archive, 'POST', { force: true })).status, 400);
  assert.equal((await f.request(archive, 'POST')).status, 409);
  assert.equal((await f.request(current)).body.campaign.id, 'CF-2026-01');
});

test('R8 archive after results creates just one draft and retains locked records and published outcomes', async (t) => {
  const f = await withScheduling(t);
  const { request } = f;
  await f.shortlist('A01');
  await f.shortlist('A02');
  for (const action of ['generate', 'confirm'])
    assert.equal((await request(schedule + '/' + action, 'POST')).status, 200);
  assert.equal((await request(archive, 'POST')).status, 409);
  const { email, password } = demoAccounts.find((a) => a.id === 'int-comms');
  const second = (await f.fixture.login({ email, password })).body.token;
  for (const [id, token] of [
    ['I01', f.interviewer],
    ['I02', second],
  ])
    assert.equal(
      (
        await request(
          '/api/interviews/' + id + '/assessment',
          'PUT',
          { notes: 'Good communication', recommendation: 'pass' },
          token,
        )
      ).status,
      201,
    );
  for (const id of ['A01', 'A02', 'A03'])
    assert.equal(
      (
        await request('/api/applications/' + id + '/result', 'PATCH', {
          decision: id === 'A01' ? 'pass' : 'fail',
        })
      ).status,
      200,
    );
  assert.equal((await request(campaign + '/results/publish', 'POST')).status, 200);
  assert.equal((await request(campaign + '/cancel', 'POST')).status, 409);
  assert.equal(
    (await request(current, 'GET', undefined, null)).body.campaign.applicationsClosed,
    true,
  );
  const cv = async (token) => {
    const res = await fetch(f.fixture.base + '/api/applications/A01/cv', {
      headers: { Authorization: 'Bearer ' + token },
    });
    await res.arrayBuffer();
    return res.status;
  };
  assert.equal(await cv(f.applicant), 200);
  assert.equal(
    (await request('/api/notifications/mine', 'GET', undefined, f.applicant)).body.notifications
      .length,
    2,
  );
  assert.equal(
    (await request('/api/interviews/mine', 'GET', undefined, f.interviewer)).body.interviews.length,
    1,
  );
  const mine = await request('/api/applications/mine', 'GET', undefined, f.applicant);
  assert.equal(mine.body.applications.length, 2);
  assert.equal(mine.body.applications[0].result.decision, 'pass');
  const old = (await request(current)).body.campaign;
  const responses = await Promise.all([request(archive, 'POST'), request(archive, 'POST')]);
  assert.deepEqual(responses.map((r) => r.status).sort(), [201, 409]);
  const next = (await request(current)).body.campaign;
  assert.equal(next.id, responses.find((r) => r.status === 201).body.campaign.id);
  assert.notEqual(next.id, old.id);
  assert.deepEqual(next.hostClub, old.hostClub);
  assert.equal(next.status, 'draft');
  assert.deepEqual(next.departments, []);
  assert.equal((await request(current, 'GET', undefined, null)).status, 404);
  const path = history + '/' + next.id;
  assert.deepEqual((await request(path + '/applications')).body.applications, []);
  const list = (await request(history)).body.campaigns;
  assert.equal(list.length, 1);
  assert.equal(list[0].id, old.id);
  assert.equal(list[0].applicationCount, 3);
  assert.equal(list[0].passCount, 1);
  assert.ok(list[0].archivedAt);
  assert.equal((await request(campaign + '/publish', 'POST')).status, 409);
  assert.equal(
    (await request('/api/applications/A01/review', 'PATCH', { status: 'rejected' })).status,
    409,
  );
  assert.equal(
    (await request('/api/applications/A01/result', 'PATCH', { decision: 'fail' })).status,
    409,
  );
  const previous = (await request('/api/applications/A01')).body.application;
  assert.equal(previous.assessment.notes, 'Good communication');
  assert.equal(previous.interview.id, 'I01');
  assert.equal(previous.result.decision, 'pass');
  const asUser = (path, token) => request(path, 'GET', undefined, token);
  const archived = (await asUser('/api/applications/mine', f.applicant)).body.applications;
  assert.deepEqual(archived, mine.body.applications);
  assert.equal(archived[0].result.decision, 'pass');
  assert.deepEqual(
    (await asUser('/api/notifications/mine', f.applicant)).body.notifications
      .map((n) => n.applicationId)
      .sort(),
    ['A01', 'A02'],
  );
  for (const path of ['/api/applications/mine/A03', campaign + '/interview-slots'])
    assert.equal((await asUser(path, f.applicant)).status, 404);
  assert.equal(await cv(f.applicant), 200);
  assert.equal(await cv(f.interviewer), 200);
  assert.equal(await cv(second), 404);
  assert.equal(await cv(f.executive), 200);
  const historyPath = '/api/interviews/history';
  for (const path of [historyPath, historyPath + '/' + old.id]) {
    for (const [token, status] of [
      [null, 401],
      [f.applicant, 403],
      [f.executive, 403],
    ])
      assert.equal((await asUser(path, token)).status, status);
  }
  for (const [token, id] of [
    [f.interviewer, 'I01'],
    [second, 'I02'],
  ]) {
    assert.deepEqual((await asUser('/api/interviews/mine', token)).body.interviews, []);
    const seasons = (await asUser(historyPath, token)).body.campaigns;
    assert.deepEqual(
      seasons.map((s) => [s.id, s.interviewCount]),
      [[old.id, 1]],
    );
    assert.equal(seasons[0].name, old.name);
    const assigned = (await asUser(historyPath + '/' + old.id, token)).body.interviews;
    assert.deepEqual(
      assigned.map((i) => i.id),
      [id],
    );
    assert.equal(assigned[0].assessment.notes, 'Good communication');
    assert.ok(!JSON.stringify(assigned).includes('reviewerNotes'));
    assert.equal((await asUser('/api/interviews/' + id, token)).body.interview.archived, true);
    assert.equal(
      (await asUser('/api/interviews/' + (id === 'I01' ? 'I02' : 'I01'), token)).status,
      404,
    );
    assert.equal(
      (
        await request(
          '/api/interviews/' + id + '/assessment',
          'PUT',
          { notes: 'Good communication', recommendation: 'pass' },
          token,
        )
      ).status,
      409,
    );
  }
  const draft = {
    name: 'Second season',
    description: old.description,
    instructions: old.instructions,
    hostClubId: old.hostClub.id,
    hostClubName: 'Renamed club',
    opensAt: previous.result.publishedAt,
    closesAt: '2026-12-10T18:00:00+07:00',
    departments: [
      {
        id: null,
        name: 'Editorial',
        positions: [{ ...old.departments[0].positions[0], id: null }],
      },
    ],
  };
  const stale = await fetch(f.fixture.base + current, {
    method: 'PUT',
    headers: {
      Authorization: 'Bearer ' + f.executive,
      'Content-Type': 'application/json',
      'X-Campaign-Id': old.id,
    },
    body: JSON.stringify(draft),
  });
  assert.equal(stale.status, 409);
  assert.equal((await request(current, 'PUT', draft)).status, 200);
  assert.equal((await request(path + '/publish', 'POST')).status, 200);
  assert.equal((await request(current, 'GET', undefined, null)).body.campaign.name, draft.name);
  assert.deepEqual((await request(campaign)).body.campaign, old);

  const published = (await request(current)).body.campaign;
  assert.equal(published.acceptingApplications, true);
  const positionId = published.departments[0].positions[0].id;
  assert.notEqual(positionId, old.departments[0].positions[0].id);
  const setup = {
    interviewDate: '2026-12-11',
    windowStart: '09:00',
    windowEnd: '10:00',
    slotDurationMinutes: 20,
    selectedRoomIds: ['R01'],
    interviewerAssignments: [
      {
        interviewerId: 'int-content',
        positionIds: [positionId],
        availabilitySlotIds: ['slot-0900'],
      },
    ],
  };
  assert.equal((await request(path + '/interview-setup', 'PUT', setup)).status, 200);
  const body = new FormData();
  for (const [field, value] of Object.entries({
    positionId,
    fullName: previous.applicant.fullName,
    email: previous.applicant.email,
    studentId: previous.applicant.studentId,
    motivation: 'New application',
    availabilitySlotIds: JSON.stringify(['slot-0900']),
  }))
    body.append(field, value);
  body.append('cv', new Blob([syntheticPdf('A04')], { type: 'application/pdf' }), 'new.pdf');
  const submitted = await fetch(f.fixture.base + path + '/applications', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + f.applicant },
    body,
  });
  assert.equal(submitted.status, 201);
  const newRows = (await request(path + '/applications')).body.applications;
  assert.deepEqual(
    newRows.map((row) => row.id),
    ['A04'],
  );
  assert.equal((await request(campaign + '/applications')).body.applications.length, 3);
  const currentRows = (await asUser('/api/applications/mine', f.applicant)).body.applications;
  const student = demoAccounts.find((a) => a.id === 'studentB');
  const otherStudent = (await f.fixture.login({ email: student.email, password: student.password }))
    .body.token;
  assert.deepEqual(
    (await asUser('/api/applications/mine', otherStudent)).body.applications.map((a) => a.id),
    ['A03'],
  );
  assert.equal((await asUser('/api/applications/mine/A04', otherStudent)).status, 404);
  assert.equal(await cv(otherStudent), 404);
  assert.equal(currentRows.length, 3);
  assert.deepEqual(currentRows.map((row) => row.id).sort(), ['A01', 'A02', 'A04']);
  assert.equal(currentRows.find((row) => row.id === 'A04').campaignId, next.id);
  assert.equal(
    (await asUser('/api/applications/mine/A01', f.applicant)).body.application.result.decision,
    'pass',
  );
  assert.equal((await asUser(historyPath + '/' + next.id, f.interviewer)).status, 404);
  assert.equal(
    (await asUser(historyPath, f.interviewer)).body.campaigns[0].clubName,
    old.hostClub.name,
  );
});

test('R8 close and create are separate Executive actions with no public campaign between seasons', async (t) => {
  const f = await withScheduling(t);
  const { request } = f;
  const close = campaign + '/close';
  for (const endpoint of [close, history]) {
    for (const [token, status] of [
      [null, 401],
      [f.applicant, 403],
      [f.interviewer, 403],
    ])
      assert.equal((await request(endpoint, 'POST', undefined, token)).status, status);
    assert.equal((await request(endpoint, 'POST', { force: true })).status, 400);
    assert.equal((await request(endpoint, 'POST')).status, 409);
  }
  const original = (await request(current)).body.campaign;
  assert.equal((await request(campaign + '/publish', 'POST')).status, 200);
  assert.equal((await request(current)).body.campaign.id, original.id);
  assert.equal((await request(history)).body.campaigns.length, 0);
  await f.shortlist('A01');
  assert.equal(
    (await request('/api/applications/A02/review', 'PATCH', { status: 'rejected' })).status,
    200,
  );
  for (const action of ['generate', 'confirm'])
    assert.equal((await request(schedule + '/' + action, 'POST')).status, 200);
  assert.equal((await request(close, 'POST')).status, 409);
  assert.equal(
    (
      await request(
        '/api/interviews/I01/assessment',
        'PUT',
        { notes: 'Good presentation', recommendation: 'pass' },
        f.interviewer,
      )
    ).status,
    201,
  );
  for (const id of ['A01', 'A02', 'A03'])
    assert.equal(
      (
        await request('/api/applications/' + id + '/result', 'PATCH', {
          decision: id === 'A01' ? 'pass' : 'fail',
        })
      ).status,
      200,
    );
  assert.equal((await request(campaign + '/results/publish', 'POST')).status, 200);
  assert.equal((await request(history, 'POST')).status, 409);
  assert.equal((await request(close, 'POST')).status, 200);
  const other = demoAccounts.find((a) => a.id === 'int-comms');
  const unassigned = (await f.fixture.login({ email: other.email, password: other.password })).body
    .token;
  assert.deepEqual(
    (await request('/api/interviews/history', 'GET', undefined, unassigned)).body.campaigns,
    [],
  );
  assert.equal(
    (await request('/api/interviews/history/' + original.id, 'GET', undefined, unassigned)).status,
    404,
  );
  assert.deepEqual(
    (await request('/api/applications/mine', 'GET', undefined, f.applicant)).body.applications
      .map((row) => row.id)
      .sort(),
    ['A01', 'A02'],
  );
  assert.equal((await request(current)).status, 404);
  assert.equal((await request(current, 'GET', undefined, null)).status, 404);
  assert.equal((await request(close, 'POST')).status, 409);
  assert.equal((await request(campaign + '/publish', 'POST')).status, 409);
  assert.equal((await request(history)).body.campaigns[0].id, original.id);
  const attempts = await Promise.all([request(history, 'POST'), request(history, 'POST')]);
  assert.deepEqual(attempts.map((r) => r.status).sort(), [201, 409]);
  const next = (await request(current)).body.campaign;
  assert.equal(next.status, 'draft');
  assert.notEqual(next.id, original.id);
  assert.deepEqual(next.hostClub, original.hostClub);
  assert.equal((await request(history, 'POST')).status, 409);
  assert.equal((await request(history)).body.campaigns.length, 1);
});

test('Executive cancellation before scheduling keeps records locked and permits a new draft', async (t) => {
  const f = await withScheduling(t);
  const { request } = f;
  const cancel = campaign + '/cancel';
  for (const [token, code] of [
    [null, 401],
    [f.applicant, 403],
    [f.interviewer, 403],
  ])
    assert.equal((await request(cancel, 'POST', undefined, token)).status, code);
  assert.equal((await request(cancel, 'POST', { force: true })).status, 400);
  assert.equal((await request(cancel, 'POST')).status, 200);
  assert.equal((await request(cancel, 'POST')).status, 409);
  assert.equal((await request(current)).status, 404);
  const [past] = (await request(history)).body.campaigns;
  assert.equal(past.cancelled, true);
  assert.equal(past.applicationCount, 3);
  assert.equal(past.publishedAt, null);
  assert.equal(
    (await request('/api/applications/mine', 'GET', undefined, f.applicant)).body.applications[0]
      .cancelled,
    true,
  );
  assert.equal((await request(campaign + '/publish', 'POST')).status, 409);
  assert.equal(
    (await request('/api/applications/A01/review', 'PATCH', { status: 'shortlisted' })).status,
    409,
  );
  assert.equal((await request(schedule + '/generate', 'POST')).status, 409);
  assert.equal((await request(schedule)).status, 200);
  const next = await request(history, 'POST');
  assert.equal(next.status, 201);
  const draft = history + '/' + next.body.campaign.id;
  assert.equal((await request(draft + '/cancel', 'POST')).status, 200);
  assert.equal((await request(history)).body.campaigns[0].applicationCount, 0);
  assert.equal((await request(history, 'POST')).status, 201);
});
test('Cancelled confirmed interviews leave the active queue and cannot publish results', async (t) => {
  const f = await withScheduling(t);
  const { request } = f;
  await f.shortlist('A01');
  assert.equal(
    (await request('/api/applications/A02/review', 'PATCH', { status: 'rejected' })).status,
    200,
  );
  for (const action of ['generate', 'confirm'])
    assert.equal((await request(schedule + '/' + action, 'POST')).status, 200);
  assert.equal((await request(campaign + '/cancel', 'POST')).status, 200);
  assert.equal((await request(campaign + '/results/publish', 'POST')).status, 409);
  assert.equal(
    (await request('/api/interviews/mine', 'GET', undefined, f.interviewer)).body.interviews.length,
    0,
  );
  assert.equal(
    (await request('/api/interviews/history', 'GET', undefined, f.interviewer)).body.campaigns[0]
      .cancelled,
    true,
  );
  assert.equal(
    (
      await request(
        '/api/interviews/I01/assessment',
        'PUT',
        { notes: 'Example', recommendation: 'pass' },
        f.interviewer,
      )
    ).status,
    409,
  );
});

test('Only the current campaign can be published even when an older record has no schedule lock', async (t) => {
  const { fixture, request } = await withScheduling(t);
  const before = (await request(current)).body.campaign;
  assert.equal((await request(campaign + '/publish', 'POST')).status, 200);
  await fixture.database.query(
    'UPDATE "' + fixture.schemaName + '".campaigns SET is_current=false,status=$2 WHERE id=$1',
    [before.id, 'draft'],
  );
  const next = await request(history, 'POST');
  assert.equal(next.status, 201);
  const stale = await request(campaign + '/publish', 'POST');
  assert.equal(stale.status, 409);
  assert.equal((await request(campaign)).body.campaign.status, 'draft');
  assert.equal((await request(current)).body.campaign.id, next.body.campaign.id);
  assert.equal((await request(current, 'GET', undefined, null)).status, 404);
});
