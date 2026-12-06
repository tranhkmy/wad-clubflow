import test from 'node:test';
import assert from 'node:assert/strict';
import { withScheduling, campaign, schedule } from '../test-support/scheduling.mjs';

test('R5 generate only shortlisted applications using qualified non-overlapping first available placements', async (t) => {
  const { request, shortlist, applicant, interviewer } = await withScheduling(t);
  assert.equal((await request(schedule)).status, 200);
  await shortlist('A01');
  await shortlist('A02');
  const generated = await request(schedule + '/generate', 'POST');
  assert.equal(generated.status, 200);
  const draft = generated.body.schedule;
  assert.deepEqual(draft.assignments.map(row => [row.applicationId, row.slotId, row.interviewer.id, row.room.id]), [
    ['A01', 'slot-0900', 'int-content', 'R01'], ['A02', 'slot-0920', 'int-comms', 'R01'],
  ]);
  assert.deepEqual(draft.conflicts, []);
  assert.deepEqual((await request(schedule)).body.schedule, draft);
  for (const token of [applicant, interviewer]) {
    assert.equal((await request(schedule, 'GET', undefined, token)).status, 403);
    assert.equal((await request(schedule + '/generate', 'POST', undefined, token)).status, 403);
  }
  assert.equal((await request(schedule, 'GET', undefined, '')).status, 401);
  assert.equal((await request('/api/campaigns/unknown/schedule')).status, 404);
  assert.equal((await request(schedule + '?sort=malicious')).status, 400);
});

test('R5 unplaceable shortlisted application remains unassigned with reason', async (t) => {
  const { request, shortlist } = await withScheduling(t);
  const { body: { setup } } = await request(campaign + '/interview-setup');
  const { interviewDate, windowStart, windowEnd, slotDurationMinutes, selectedRoomIds } = setup;
  const saved = await request(campaign + '/interview-setup', 'PUT', {
    interviewDate, windowStart, windowEnd, slotDurationMinutes, selectedRoomIds,
    interviewerAssignments: setup.interviewers.map(person => ({
      interviewerId: person.id, positionIds: person.positionIds,
      availabilitySlotIds: person.id === 'int-content' ? ['slot-0940'] : person.availabilitySlotIds,
    })),
  });
  assert.equal(saved.status, 200);
  await shortlist('A01');
  const { status, body } = await request(schedule + '/generate', 'POST');
  assert.equal(status, 200);
  assert.equal(body.schedule.assignments[0].status, 'unassigned');
  assert.ok(body.schedule.assignments[0].reason);
  assert.equal((await request('/api/applications/A01')).body.application.status, 'shortlisted');
});
