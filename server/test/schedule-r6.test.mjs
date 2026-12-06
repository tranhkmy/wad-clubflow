import test from 'node:test';
import assert from 'node:assert/strict';
import { withScheduling, schedule, campaign, adjacent, assignment } from '../test-support/scheduling.mjs';

test('R6 validation detects applicant, room and interviewer overlaps and permits adjacent slots', async (t) => {
  const { request, shortlist } = await withScheduling(t);
  await shortlist('A01');
  await shortlist('A02');
  const generated = await request(schedule + '/generate', 'POST');
  assert.equal(generated.status, 200);
  const body = { assignments: [adjacent[0], assignment('A02','slot-0900','int-comms','R02')] };
  const validation = await request(schedule + '/validate','POST',body);
  assert.equal(validation.status,200);
  assert.deepEqual(validation.body.schedule.conflicts.map(x=>x.code),['APPLICANT_OVERLAP']);
  assert.ok(validation.body.schedule.assignments.every(x=>x.status==='conflict'));
  assert.deepEqual(validation.body.schedule.conflicts[0].applicationIds,['A01','A02']);
  assert.deepEqual((await request(schedule)).body.schedule,generated.body.schedule);
  const room = await request(schedule,'PUT',{assignments:[adjacent[0], assignment('A02','slot-0900','int-comms','R01')]});
  assert.equal(room.status,200);
  assert.ok(room.body.schedule.conflicts.some(x=>x.code==='ROOM_OVERLAP'));
  const invalid = await request(schedule,'PUT',{assignments:[adjacent[0],assignment('A02','slot-0900','int-content','R01')]});
  assert.equal(invalid.status,400);
  assert.ok(invalid.body.error.fields['assignments.1.interviewerId']);
  assert.deepEqual((await request(schedule)).body.schedule,room.body.schedule);
  const {body:{setup}}=await request(campaign+'/interview-setup');
  const {interviewDate,windowStart,windowEnd,slotDurationMinutes,selectedRoomIds}=setup;
  assert.equal((await request(campaign+'/interview-setup','PUT',{
    interviewDate,windowStart,windowEnd,slotDurationMinutes,selectedRoomIds,
    interviewerAssignments:setup.interviewers.map(p=>({interviewerId:p.id,positionIds:p.id==='int-content'?[...p.positionIds,'communications-member']:p.positionIds,availabilitySlotIds:p.availabilitySlotIds}))
  })).status,200);
  const person=await request(schedule+'/validate','POST',{assignments:[adjacent[0],assignment('A02','slot-0900','int-content','R02')]});
  assert.equal(person.status,200);
  assert.ok(person.body.schedule.conflicts.some(x=>x.code==='INTERVIEWER_OVERLAP'));
  const resolved=await request(schedule,'PUT',{assignments:adjacent});
  assert.equal(resolved.status,200);
  assert.deepEqual(resolved.body.schedule.conflicts,[]);
  assert.equal(resolved.body.schedule.confirmation.canConfirm,true);
});
