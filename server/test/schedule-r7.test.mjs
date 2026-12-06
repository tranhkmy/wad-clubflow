import test from 'node:test';
import assert from 'node:assert/strict';
import { withScheduling, campaign, schedule, adjacent, assignment } from '../test-support/scheduling.mjs';

test('R7 confirmation checks closure, review and assignments, persists interviews and locks mutations', async (t) => {
  const { request, shortlist, applicant, interviewer } = await withScheduling(t);
  const open = await request(schedule+'/confirm','POST');
  assert.equal(open.status,409);
  assert.ok(open.body.error.fields.campaign);
  await shortlist('A01');
  assert.equal((await request(schedule+'/generate','POST')).status,200);
  const pending = await request(schedule+'/confirm','POST');
  assert.equal(pending.status,409);
  assert.ok(pending.body.error.fields['assignments.A02']);
  await shortlist('A02');
  const missing = await request(schedule+'/confirm','POST');
  assert.equal(missing.status,409);
  assert.ok(missing.body.error.fields['assignments.A02']);
  assert.equal((await request(schedule,'PUT',{assignments:[adjacent[0],assignment('A02','slot-0900','int-comms','R02')]})).status,200);
  const conflict = await request(schedule+'/confirm','POST');
  assert.equal(conflict.status,409);
  assert.ok(conflict.body.error.fields['assignments.A01']);
  assert.ok(conflict.body.error.fields['assignments.A02']);
  assert.equal((await request(schedule,'PUT',{assignments:adjacent})).status,200);
  assert.equal((await request(schedule+'/confirm','POST',undefined,applicant)).status,403);
  const confirmed=await request(schedule+'/confirm','POST');
  assert.equal(confirmed.status,200);
  assert.equal(confirmed.body.schedule.state,'confirmed');
  assert.ok(confirmed.body.schedule.assignments.every(row=>row.status==='confirmed'));
  assert.deepEqual((await request(schedule)).body.schedule,confirmed.body.schedule);
  for(const [path,method,body] of [[schedule+'/generate','POST'],[schedule+'/confirm','POST'],[schedule+'/validate','POST',{assignments:adjacent}],[schedule,'PUT',{assignments:adjacent}],['/api/applications/A01/review','PATCH',{status:'rejected'}]]) {
    const refused=await request(path,method,body);
    assert.equal(refused.status,409);
    assert.equal(refused.body.error.code,'CAMPAIGN_LOCKED');
  }
  assert.equal((await request(campaign+'/interview-setup')).body.setup.readOnly,true);
  const mine=await request('/api/interviews/mine','GET',undefined,interviewer);
  assert.equal(mine.status,200);
  assert.deepEqual(mine.body.interviews.map(x=>x.applicationId),['A01']);
  const assessed=await request('/api/interviews/'+mine.body.interviews[0].id+'/assessment','PUT',{notes:'Relevant experience.',recommendation:'pass'},interviewer);
  assert.equal(assessed.status,201);
});
