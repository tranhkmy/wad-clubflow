import assert from 'node:assert/strict';
import { test } from 'node:test';
import { withScheduling,schedule } from '../test-support/scheduling.mjs';
test('S1 NUL resource IDs return generic not-found after successful authorized resource controls',async t=>{
 const f=await withScheduling(t);await f.shortlist('A01');await f.shortlist('A02');
 assert.equal((await f.request(schedule+'/generate','POST')).status,200);assert.equal((await f.request(schedule+'/confirm','POST')).status,200);
 const paths=[
 ['/api/campaigns/CF-2026-01','/api/campaigns/CF-2026-01%00',f.executive],
 ['/api/campaigns/CF-2026-01/interview-setup','/api/campaigns/CF-2026-01%00/interview-setup',f.executive],
 ['/api/campaigns/CF-2026-01/schedule','/api/campaigns/CF-2026-01%00/schedule',f.executive],
 ['/api/campaigns/CF-2026-01/results','/api/campaigns/CF-2026-01%00/results',f.executive],
 ['/api/applications/mine/A01','/api/applications/mine/A01%00',f.applicant],
 ['/api/applications/A01','/api/applications/A01%00',f.executive],
 ['/api/interviews/I01','/api/interviews/I01%00',f.interviewer],
 ];
 for(const [valid,invalid,token] of paths){assert.equal((await f.request(valid,'GET',undefined,token)).status,200,'authorized control: '+valid);const r=await f.request(invalid,'GET',undefined,token);assert.equal(r.status,404,invalid);assert.equal(r.body.error.code,'NOT_FOUND');assert.deepEqual(r.body.error.fields,{});}
 for(const token of [null,'bad-token'])assert.equal((await f.request('/api/campaigns/CF-2026-01%00','GET',undefined,token)).status,401);
});
