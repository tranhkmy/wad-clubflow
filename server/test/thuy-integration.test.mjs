import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdir,writeFile } from 'node:fs/promises';
import path from 'node:path';
import { withScheduling,campaign,schedule } from '../test-support/scheduling.mjs';
import { syntheticPdf } from '../db/synthetic-pdf.mjs';
const own='/api/applications/mine';
const notes='Relevant writing experience.';
async function confirm(f) {
 await f.shortlist('A01');await f.shortlist('A02');
 assert.equal((await f.request(schedule+'/generate','POST')).status,200);
 assert.equal((await f.request(schedule+'/confirm','POST')).status,200);
}
test('S5 protected CV reader opens legacy seed and generated private keys after owner authorization',async t=>{
 const f=await withScheduling(t);
 const open=()=>fetch(f.fixture.base+'/api/applications/A01/cv',{headers:{Authorization:'Bearer '+f.applicant}});
 assert.equal((await open()).status,200,'legacy key control');
 const key='clubflow/cv/integration-generated.pdf';const bytes=syntheticPdf('A01');
 await mkdir(path.join(f.fixture.config.uploadDir,'clubflow','cv'),{recursive:true});
 await writeFile(path.join(f.fixture.config.uploadDir,...key.split('/')),bytes);
 await f.fixture.database.query('UPDATE "'+f.fixture.schemaName+'".cvs SET storage_key=$1 WHERE application_id=$2',[key,'A01']);
 const response=await open();assert.equal(response.status,200);assert.equal(response.headers.get('Content-Type'),'application/pdf');assert.deepEqual(Buffer.from(await response.arrayBuffer()),bytes);
 assert.equal((await fetch(f.fixture.base+'/uploads/'+key)).status,404);
});
test('S4 own reads reveal only confirmed interviews and atomically published decisions using real workflow APIs',async t=>{
 const f=await withScheduling(t);
 const mine=()=>f.request(own,'GET',undefined,f.applicant);
 assert.equal((await mine()).status,200);assert.equal((await mine()).body.applications[0].interview,null);
 await confirm(f);
 const after=(await mine()).body.applications;assert.equal(after[0].interview.id,'I01');assert.equal(after[1].interview.id,'I02');
 assert.equal(after[0].result,null);
 for(const [id,token] of [['I01',f.interviewer],['I02',(await f.fixture.login({email:'int-comms@clubflow.test',password:'int-comms-demo'})).body.token]])assert.equal((await f.request('/api/interviews/'+id+'/assessment','PUT',{notes:'Clear examples.',recommendation:'pass'},token)).status,201);
 for(const [id,decision] of [['A01','pass'],['A02','fail'],['A03','fail']])assert.equal((await f.request('/api/applications/'+id+'/result','PATCH',{decision})).status,200);
 const unpublished=await mine();assert.ok(unpublished.body.applications.every(a=>a.result===null));assert.ok(!JSON.stringify(unpublished.body).includes(notes));
 assert.equal((await f.request(campaign+'/results/publish','POST')).status,200);
 const published=await mine();assert.deepEqual(published.body.applications.map(a=>a.result),[{decision:'pass',publishedAt:'2026-12-01T10:05:00+07:00'},{decision:'fail',publishedAt:'2026-12-01T10:05:00+07:00'}]);
 const b=(await f.fixture.login({email:'studentb@clubflow.test',password:'studentb-demo'})).body.token;
 const foreign=await f.request(own+'/A01','GET',undefined,b);assert.equal(foreign.status,404);
 const bOwn=(await f.request(own,'GET',undefined,b)).body.applications;assert.equal(bOwn.length,1);assert.equal(bOwn[0].id,'A03');assert.equal(bOwn[0].interview,null);assert.equal(bOwn[0].result.decision,'fail');
 for(const result of [published.body,bOwn])for(const field of ['reviewerNotes','draftResult','assessment','storage_key',notes])assert.ok(!JSON.stringify(result).includes(field));
});
test('S4 notifications are empty before publication then caller owned ordered and stable on repeated publication',async t=>{
 const f=await withScheduling(t);const route='/api/notifications/mine';
 const mine=()=>f.request(route,'GET',undefined,f.applicant);
 assert.equal((await mine()).status,200);assert.deepEqual((await mine()).body,{notifications:[]});
 await confirm(f);
 for(const [id,token] of [['I01',f.interviewer],['I02',(await f.fixture.login({email:'int-comms@clubflow.test',password:'int-comms-demo'})).body.token]])assert.equal((await f.request('/api/interviews/'+id+'/assessment','PUT',{notes:'Clear examples.',recommendation:'pass'},token)).status,201);
 for(const id of ['A01','A02','A03'])assert.equal((await f.request('/api/applications/'+id+'/result','PATCH',{decision:id==='A01'?'pass':'fail'})).status,200);
 assert.deepEqual((await mine()).body,{notifications:[]});
 assert.equal((await f.request(campaign+'/results/publish','POST')).status,200);
 const notifications=(await mine()).body.notifications;assert.deepEqual(notifications.map(n=>n.id),['N02','N01']);assert.deepEqual(notifications.map(n=>n.applicationId),['A02','A01']);
 for(const n of notifications){assert.deepEqual(Object.keys(n).sort(),['applicationId','createdAt','id','kind','message']);assert.equal(n.kind,'application_result');assert.equal(n.createdAt,'2026-12-01T10:05:00+07:00');assert.equal(n.message,'The result for application '+n.applicationId+' has been published. Open it to view the decision.');}
 assert.equal((await f.request(campaign+'/results/publish','POST')).status,200);assert.deepEqual((await mine()).body.notifications,notifications);
 const b=(await f.fixture.login({email:'studentb@clubflow.test',password:'studentb-demo'})).body.token;
 assert.deepEqual((await f.request(route,'GET',undefined,b)).body.notifications.map(n=>n.applicationId),['A03']);
 assert.equal((await f.request(route,'GET',undefined,null)).status,401);
 for(const token of [f.executive,f.interviewer])assert.equal((await f.request(route,'GET',undefined,token)).status,403);
 assert.equal((await f.request(route+'?userId=studentB','GET',undefined,f.applicant)).status,400);
});
