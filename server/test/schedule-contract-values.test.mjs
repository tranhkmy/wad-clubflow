import assert from 'node:assert/strict';
import { test } from 'node:test';
import { withScheduling,schedule } from '../test-support/scheduling.mjs';
test('R6 conflict assignments preserve the documented null reason while conflicts carry refusal details',async t=>{
 const f=await withScheduling(t);await f.shortlist('A01');await f.shortlist('A02');
 assert.equal((await f.request(schedule+'/generate','POST')).status,200);
 const result=await f.request(schedule+'/validate','POST',{assignments:[
 {applicationId:'A01',interviewerId:'int-content',roomId:'R01',slotId:'slot-0900'},
 {applicationId:'A02',interviewerId:'int-comms',roomId:'R02',slotId:'slot-0900'}]});
 assert.equal(result.status,200);const s=result.body.schedule;
 assert.equal(s.conflicts[0].code,'APPLICANT_OVERLAP');assert.deepEqual(s.conflicts[0].applicationIds,['A01','A02']);
 assert.ok(s.conflicts[0].message.length>0);
 for(const row of s.assignments){assert.equal(row.status,'conflict');assert.equal(row.reason,null);}
});
