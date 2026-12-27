import assert from 'node:assert/strict';
import test from 'node:test';
import { schedule, assignment, withScheduling } from '../test-support/scheduling.mjs';

test('R5 a newly shortlisted application can be assigned without regenerating a saved draft', async (t) => {
  const { request, shortlist } = await withScheduling(t);
  await shortlist('A01');
  const generated = await request(schedule + '/generate', 'POST');
  assert.equal(generated.status, 200);
  assert.equal(generated.body.schedule.assignments[0].slotId, 'slot-0900');

  await shortlist('A02');
  const draft = await request(schedule);
  assert.equal(draft.status, 200);
  assert.equal(draft.body.schedule.assignments[0].slotId, 'slot-0900');
  const added = draft.body.schedule.assignments.find((row) => row.applicationId === 'A02');
  assert.equal(added?.status, 'unassigned');
  assert.equal(added.slotId, null);
  assert.ok(added.reason);
  assert.equal(draft.body.schedule.confirmation.canConfirm, false);

  const assignments = [
    assignment('A01', 'slot-0900', 'int-content', 'R01'),
    assignment('A02', 'slot-0920', 'int-comms', 'R01'),
  ];
  const checked = await request(schedule + '/validate', 'POST', { assignments });
  assert.equal(checked.status, 200);
  assert.equal(checked.body.schedule.assignments[1].status, 'proposed');
  assert.equal((await request(schedule)).body.schedule.assignments[1].status, 'unassigned');
  const saved = await request(schedule, 'PUT', { assignments });
  assert.equal(saved.status, 200);
  assert.equal(saved.body.schedule.assignments[1].status, 'proposed');
});

test('R6 explicitly clearing an assignment reports an unassigned row without claiming no options are free', async (t) => {
  const { request, shortlist } = await withScheduling(t);
  await shortlist('A01');
  assert.equal((await request(schedule + '/generate', 'POST')).status, 200);
  const assignments = [assignment('A01', null, null, null)];
  const checked = await request(schedule + '/validate', 'POST', { assignments });
  assert.equal(checked.status, 200);
  const [row] = checked.body.schedule.assignments;
  assert.equal(row.status, 'unassigned');
  assert.equal(row.reason, 'Assign an available slot, interviewer and room.');
  assert.equal(checked.body.schedule.confirmation.canConfirm, false);
  const saved = await request(schedule, 'PUT', { assignments });
  assert.equal(saved.status, 200);
  assert.equal(saved.body.schedule.assignments[0].reason, row.reason);
});
