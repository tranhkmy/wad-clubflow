import assert from 'node:assert/strict';
import { test } from 'node:test';
import http from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { createFixture, demoAccounts } from '../test-support/fixture.mjs';
import { syntheticPdf } from '../db/synthetic-pdf.mjs';
const contract=JSON.parse(await readFile(new URL('./fixtures/application-contract.json',import.meta.url),'utf8'));
const campaign='CF-2026-01';
const post='/api/campaigns/'+campaign+'/applications';
const mine='/api/applications/mine';
const pdf=syntheticPdf('A04');
const limit=5242880;
const defaults={positionId:'design-member',fullName:'Student A',studentId:'24120001',email:'studenta@clubflow.test',motivation:'I would like to contribute to the club through this position.',availabilitySlotIds:'["slot-0900","slot-0920"]'};
async function scenario(t) {
 const f=await createFixture();t.after(()=>f.dispose());
 const tokens=new Map();
 const token=async account=>{
  if(!tokens.has(account)) {const user=demoAccounts.find(a=>a.id===account);const r=await f.login({email:user.email,password:user.password});assert.equal(r.response.status,200);tokens.set(account,r.body.token);}
  return tokens.get(account);
 };
 async function request(method,route,{account='studentA',bearer,body,headers={}}={}) {
  const auth=bearer ?? (account ? await token(account):null);
  const response=await fetch(f.base+route,{method,headers:{...(auth?{Authorization:'Bearer '+auth}:{}),...headers},body});
  return {status:response.status,body:await response.json()};
 }
 function form({fields={},omit=[],bytes=pdf,name='cv.pdf',mime='application/pdf',files=1,extra=[]}={}) {
  const body=new FormData();for(const [key,value] of Object.entries({...defaults,...fields})) if(!omit.includes(key)) body.append(key,value);
  if(!omit.includes('cv')) for(let i=0;i<files;i++) body.append('cv',new Blob([bytes],{type:mime}),name);
  for(const [key,value] of extra) body.append(key,value);
  return body;
 }
 const submit=(options={},requestOptions={})=>request('POST',post,{...requestOptions,body:form(options)});
 async function allowed() {const r=await request('GET',mine);assert.equal(r.status,200,'own-list positive control must succeed');assert.deepEqual(r.body,contract.mine);}
 async function snapshot() {
  const ns='"'+f.schemaName+'"';const rows={};
  for(const name of ['applications','application_availability','cvs','id_counters']) rows[name]=(await f.database.query('SELECT * FROM '+ns+'.'+name+' ORDER BY 1,2')).rows;
  const files=[];
  async function walk(dir) {for(const entry of await readdir(dir,{withFileTypes:true})){const target=path.join(dir,entry.name);if(entry.isDirectory())await walk(target);else files.push([path.relative(f.config.uploadDir,target),(await readFile(target)).toString('base64')]);}}
  await walk(f.config.uploadDir);files.sort((a,b)=>a[0].localeCompare(b[0]));return {rows,files};
 }
 return {...f,request,form,submit,allowed,snapshot,token};
}
function error(r,status,code,message) {
 assert.equal(r.status,status);assert.deepEqual(Object.keys(r.body),['error']);assert.equal(r.body.error.code,code);
 if(message)assert.equal(r.body.error.message,message);
 assert.ok(r.body.error.fields && typeof r.body.error.fields==='object' && !Array.isArray(r.body.error.fields));
 return r.body.error;
}
function invalid(r,field) {const e=error(r,400,'VALIDATION_ERROR','Correct the highlighted fields.');assert.equal(typeof e.fields[field],'string',field);}

test('S4 own application reads match the contract and hide foreign records and private fields',async t=>{
 const f=await scenario(t);await f.allowed();
 assert.deepEqual((await f.request('GET',mine+'/A01')).body,contract.detail);
 const b=await f.request('GET',mine,{account:'studentB'});assert.equal(b.status,200);assert.deepEqual(b.body.applications.map(a=>a.id),['A03']);
 for(const id of ['A03','unknown',encodeURIComponent("' OR '1'='1")]) error(await f.request('GET',mine+'/'+id),404,'NOT_FOUND','Application not found.');
 for(const value of [JSON.stringify(contract.mine),JSON.stringify(b.body)]) for(const secret of ['reviewerNotes','reviewer_notes','storageKey','storage_key','Relevant writing experience.','draftResult','assessment'])assert.ok(!value.includes(secret));
 assert.equal(contract.mine.applications[0].interview,null);assert.equal(contract.mine.applications[0].result,null);
});

test('R2 a valid PDF submission creates independent A04 and preserves every seeded application',async t=>{
 const f=await scenario(t);await f.allowed();const before=await f.snapshot();
 const r=await f.submit();assert.equal(r.status,201);assert.deepEqual(r.body,contract.created);
 for(const app of before.rows.applications)assert.deepEqual((await f.snapshot()).rows.applications.find(a=>a.id===app.id),app);
 const own=await f.request('GET',mine);assert.deepEqual(own.body.applications.map(a=>a.id),['A01','A02','A04']);
 assert.deepEqual((await f.request('GET',mine+'/A04')).body,{application:contract.created.application});
 const rows=(await f.snapshot()).rows;const cv=rows.cvs.find(row=>row.application_id==='A04');
 assert.match(cv.storage_key,/^[a-zA-Z0-9/_-]+[.]pdf$/);assert.ok(!cv.storage_key.includes('..'));assert.ok(!path.isAbsolute(cv.storage_key));assert.notEqual(cv.storage_key,'cv.pdf');
 const target=path.resolve(f.config.uploadDir,...cv.storage_key.split('/'));assert.ok(target.startsWith(path.resolve(f.config.uploadDir)+path.sep));
 assert.deepEqual(await readFile(target),pdf);
 for(const route of ['/uploads/'+cv.storage_key,'/api/uploads/'+cv.storage_key])assert.equal((await fetch(f.base+route)).status,404);
 assert.equal(rows.applications.find(a=>a.id==='A04').applicant_id,'studentA');
 assert.deepEqual(rows.application_availability.filter(a=>a.application_id==='A04').map(a=>a.slot_id),['slot-0900','slot-0920']);
});

test('R3 duplicate Content returns A01 without overwriting records files or ID counters',async t=>{
 const f=await scenario(t);await f.allowed();const before=await f.snapshot();
 const duplicate=await f.submit({fields:{positionId:'content-member'}});assert.equal(duplicate.status,409);assert.deepEqual(duplicate.body,contract.duplicate);
 assert.deepEqual(await f.snapshot(),before);
 const valid=await f.submit();assert.equal(valid.status,201);assert.equal(valid.body.application.id,'A04');
 const after=await f.snapshot();assert.equal((await f.submit()).status,409);assert.deepEqual(await f.snapshot(),after);
});

test('R2 missing malformed and unknown fields are refused before an open duplicate with no mutation',async t=>{
 const f=await scenario(t);await f.allowed();const before=await f.snapshot();
 for(const field of [...Object.keys(defaults),'cv']) {invalid(await f.submit({omit:[field]}),field);assert.deepEqual(await f.snapshot(),before);}
 const variants=[
  [{fullName:' '},'fullName'],[{studentId:''},'studentId'],[{email:'not-an-email'},'email'],
  [{motivation:' '},'motivation'],[{motivation:Array(301).fill('word').join(' ')},'motivation'],
  [{availabilitySlotIds:'not JSON'},'availabilitySlotIds'],[{availabilitySlotIds:'[]'},'availabilitySlotIds'],
  [{availabilitySlotIds:'["slot-0900","slot-0900"]'},'availabilitySlotIds'],
  [{availabilitySlotIds:'["slot-foreign"]'},'availabilitySlotIds'],[{availabilitySlotIds:'{"$ne":null}'},'availabilitySlotIds'],
  [{applicantId:'studentB'},'applicantId'],[{role:'executive'},'role'],[{status:'shortlisted'},'status'],
  [{reviewerNotes:'injected'},'reviewerNotes'],
 ];
 for(const [fields,field] of variants) {invalid(await f.submit({fields}),field);assert.deepEqual(await f.snapshot(),before);}
 invalid(await f.submit({fields:{positionId:'content-member',motivation:''}}),'motivation');assert.deepEqual(await f.snapshot(),before);
 const valid=await f.submit({fields:{motivation:Array(300).fill('word').join(' ')}});assert.equal(valid.status,201);assert.equal(valid.body.application.id,'A04');
});

test('S5 PDF signature and size limits are enforced with complete rejection cleanup',async t=>{
 const f=await scenario(t);await f.allowed();const before=await f.snapshot();
 for(const options of [
  {bytes:Buffer.from('<html>not a PDF</html>')},{bytes:Buffer.alloc(0)},
  {bytes:Buffer.concat([Buffer.from('%PDF-'),Buffer.alloc(limit-4)])},
 ]) {invalid(await f.submit(options),'cv');assert.deepEqual(await f.snapshot(),before);}
 const oversized=await f.submit({bytes:Buffer.concat([Buffer.from('%PDF-'),Buffer.alloc(limit)])});assert.deepEqual(oversized.body,contract.oversize);assert.equal(oversized.status,400);
 assert.deepEqual(await f.snapshot(),before);
 const boundary=Buffer.alloc(limit,32);pdf.copy(boundary);const good=await f.submit({bytes:boundary});assert.equal(good.status,201);assert.equal(good.body.application.cv.sizeBytes,limit);
 const stored=(await f.snapshot()).rows.cvs.find(c=>c.application_id==='A04');assert.deepEqual(await readFile(path.join(f.config.uploadDir,...stored.storage_key.split('/'))),boundary);
});

test('S5 duplicate multipart fields and files and malformed boundaries leave no stored data',async t=>{
 const f=await scenario(t);await f.allowed();const before=await f.snapshot();
 invalid(await f.submit({files:2}),'cv');assert.deepEqual(await f.snapshot(),before);
 invalid(await f.submit({extra:[['positionId','content-member']]}),'positionId');assert.deepEqual(await f.snapshot(),before);
 const bad=await f.request('POST',post,{headers:{'Content-Type':'multipart/form-data; boundary=missing'},body:'incomplete multipart'});
 error(bad,400,'VALIDATION_ERROR');assert.deepEqual(await f.snapshot(),before);
 const noBoundary=await f.request('POST',post,{headers:{'Content-Type':'multipart/form-data'},body:'data'});error(noBoundary,400,'VALIDATION_ERROR');assert.deepEqual(await f.snapshot(),before);
 assert.equal((await f.submit()).status,201);
});

test('R3 concurrent submissions create one record and private file and both refer to the same A04',async t=>{
 const f=await scenario(t);await f.allowed();const before=await f.snapshot();
 const results=await Promise.all([f.submit(),f.submit()]);assert.deepEqual(results.map(r=>r.status).sort(),[201,409]);
 assert.equal(results.find(r=>r.status===201).body.application.id,'A04');assert.equal(results.find(r=>r.status===409).body.error.applicationId,'A04');
 const after=await f.snapshot();assert.equal(after.rows.applications.length,before.rows.applications.length+1);assert.equal(after.rows.cvs.length,before.rows.cvs.length+1);assert.equal(after.files.length,before.files.length+1);
 for(const app of before.rows.applications)assert.deepEqual(after.rows.applications.find(a=>a.id===app.id),app);
});

test('S4 application actions require a valid Applicant principal after successful read and write controls',async t=>{
 const f=await scenario(t);await f.allowed();assert.equal((await f.submit()).status,201);const before=await f.snapshot();
 for(const [method,route] of [['GET',mine],['GET',mine+'/A01'],['POST',post]]) {
  for(const options of [{account:null},{bearer:'invalid-token'}])error(await f.request(method,route,{...options,body:method==='POST'?f.form():undefined}),401,'UNAUTHORIZED');
  for(const account of ['exec','int-content','int-comms'])error(await f.request(method,route,{account,body:method==='POST'?f.form():undefined}),403,'FORBIDDEN');
 }
 assert.deepEqual(await f.snapshot(),before);
});

test('S1 application queries operator objects and unknown references cannot expose or modify data',async t=>{
 const f=await scenario(t);await f.allowed();const before=await f.snapshot();
 for(const route of [mine,mine+'/A01'])error(await f.request('GET',route+'?userId=studentB'),400,'VALIDATION_ERROR');
 error(await f.request('POST',post+'?role=executive',{body:f.form()}),400,'VALIDATION_ERROR');
 for(const id of ['unknown',"' OR '1'='1",'{"$ne":null}'])error(await f.submit({fields:{positionId:id}}),404,'NOT_FOUND');
 error(await f.request('POST','/api/campaigns/unknown/applications',{body:f.form()}),404,'NOT_FOUND');
 assert.deepEqual(await f.snapshot(),before);assert.equal((await f.submit()).status,201);
});

test('R2 prepared closure takes precedence over invalid forms and existing applications after authorization',async t=>{
 const f=await scenario(t);await f.allowed();const before=await f.snapshot();
 await f.database.query('UPDATE "'+f.schemaName+'".campaigns SET applications_closed=true WHERE id=$1',[campaign]);
 // Bounded initial closure state; this does not prove My's generation API.
 for(const fields of [{positionId:'content-member'},{positionId:'design-member',motivation:''}])error(await f.submit({fields}),409,'CAMPAIGN_CLOSED');
 error(await f.submit({}, {account:'exec'}),403,'FORBIDDEN');error(await f.submit({}, {account:null}),401,'UNAUTHORIZED');
 assert.deepEqual(await f.snapshot(),before);assert.equal((await f.request('GET',mine+'/A01')).status,200);
});

test('S5 database refusal rolls back new application metadata counters availability and uploaded bytes',async t=>{
 const f=await scenario(t);await f.allowed();const before=await f.snapshot();const ns='"'+f.schemaName+'"';
 // Fixture-only fault injection into this isolated schema, never a production API.
 await f.database.query('CREATE FUNCTION '+ns+".refuse_new_cv() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'fixture CV persistence refusal'; END $$");
 await f.database.query('CREATE TRIGGER refuse_cv BEFORE INSERT ON '+ns+'.cvs FOR EACH ROW EXECUTE FUNCTION '+ns+'.refuse_new_cv()');
 const refused=await f.submit();error(refused,500,'INTERNAL_ERROR');assert.ok(!JSON.stringify(refused.body).includes('fixture CV persistence refusal'));assert.deepEqual(await f.snapshot(),before);
 await f.database.query('DROP TRIGGER refuse_cv ON '+ns+'.cvs');
 const valid=await f.submit();assert.equal(valid.status,201);assert.equal(valid.body.application.id,'A04');
});

test('R7 prepared confirmation locks submission before duplicate and form validation while own reads stay available',async t=>{
 const f=await scenario(t);await f.allowed();const baseline=await f.snapshot();
 const schema='"'+f.schemaName+'"';
 // Same consistent prepared-state fixture as campaign guard tests; no confirmation API claim.
  await f.database.transaction(async (tx) => {
    await tx.query('UPDATE ' + schema + '.applications SET status=$1 WHERE id=ANY($2::text[])', ['shortlisted', ['A01', 'A02']]);
    await tx.query('UPDATE ' + schema + '.campaigns SET applications_closed=true WHERE id=$1', [campaign]);
    await tx.query('UPDATE ' + schema + '.workflow_state SET current_at=$1,phase=$2 WHERE campaign_id=$3',
      ['2026-12-01T10:00:00+07:00', 'interviews_complete', campaign]);
    await tx.query('INSERT INTO ' + schema + '.schedules (campaign_id,state,confirmed_at) VALUES ($1,$2,$3)',
      [campaign, 'confirmed', '2026-11-30T18:00:00+07:00']);
    for (const [app, interviewer, slot, interview, start, end] of [
      ['A01', 'int-content', 'slot-0900', 'I01', '09:00', '09:20'],
      ['A02', 'int-comms', 'slot-0920', 'I02', '09:20', '09:40'],
    ]) {
      await tx.query('INSERT INTO ' + schema + '.schedule_assignments (campaign_id,application_id,interviewer_id,room_id,slot_id) VALUES ($1,$2,$3,$4,$5)',
        [campaign, app, interviewer, 'R01', slot]);
      await tx.query('INSERT INTO ' + schema + '.interviews (id,campaign_id,application_id,interviewer_id,room_id,slot_id,starts_at,ends_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
        [interview, campaign, app, interviewer, 'R01', slot, '2026-12-01T' + start + ':00+07:00', '2026-12-01T' + end + ':00+07:00']);
    }
  });
 for(const fields of [{positionId:'content-member'},{motivation:''}])error(await f.submit({fields}),409,'CAMPAIGN_LOCKED','This campaign is read-only after schedule confirmation.');
 assert.deepEqual(await f.snapshot(),{...baseline,rows:{...baseline.rows,applications:baseline.rows.applications.map(a=>['A01','A02'].includes(a.id)?{...a,status:'shortlisted'}:a)}});
 assert.equal((await f.request('GET',mine+'/A01')).status,200);
});

test('S5 an aborted partial multipart upload leaves no rows or files and the next valid submission succeeds',async t=>{
 const f=await scenario(t);await f.allowed();const before=await f.snapshot();const bearer=await f.token('studentA');
 const boundary='clubflow-partial-upload';
 await new Promise((resolve,reject)=>{
  const req=http.request(f.base+post,{method:'POST',headers:{Authorization:'Bearer '+bearer,'Content-Type':'multipart/form-data; boundary='+boundary}},res=>{res.resume();});
  let expectedAbort=false;
  req.on('error',e=>expectedAbort?resolve():reject(e));
  req.flushHeaders();
  req.write('--'+boundary+'\r\nContent-Disposition: form-data; name="cv"; filename="cv.pdf"\r\nContent-Type: application/pdf\r\n\r\n%PDF-1.4\npartial');
  setTimeout(()=>{expectedAbort=true;req.destroy();resolve();},50);
 });
 // Allow the peer's abort/close handlers to finish before inspecting files/rows.
 await new Promise(resolve=>setTimeout(resolve,150));
 assert.deepEqual(await f.snapshot(),before);const valid=await f.submit();assert.equal(valid.status,201);assert.equal(valid.body.application.id,'A04');
});

for (const options of [
 {name:'../../index.js',mime:'application/pdf'},
 {name:'cv.txt',mime:'text/html'},
 {name:'cv.pdf',mime:'application/octet-stream'},
]) test('S5 byte-valid PDF is accepted independently of filename and MIME: '+options.name+' / '+options.mime,async t=>{
 const f=await scenario(t);await f.allowed();
 // Existing source assertions for HTML/empty/oversize bytes remain in the earlier S5 test.
 const before=await f.snapshot();const result=await f.submit(options);
 assert.equal(result.status,201,'official S5 requires accepted PDF bytes under a generated key');assert.equal(result.body.application.id,'A04');
 const row=(await f.snapshot()).rows.cvs.find(c=>c.application_id==='A04');
 assert.equal(row.mime_type,'application/pdf');assert.match(row.storage_key,/^clubflow\/cv\/[a-f0-9-]+[.]pdf$/);
 assert.ok(!row.storage_key.includes('..'));assert.ok(!row.storage_key.includes('index.js'));
 const stored=path.resolve(f.config.uploadDir,...row.storage_key.split('/'));assert.ok(stored.startsWith(path.resolve(f.config.uploadDir)+path.sep));
 assert.deepEqual(await readFile(stored),pdf);
 const opened=await fetch(f.base+'/api/applications/A04/cv',{headers:{Authorization:'Bearer '+await f.token('studentA')}});
 assert.equal(opened.status,200);assert.equal(opened.headers.get('content-type'),'application/pdf');assert.deepEqual(Buffer.from(await opened.arrayBuffer()),pdf);
 assert.equal((await fetch(f.base+'/uploads/'+row.storage_key)).status,404);
 for(const previous of before.rows.applications)assert.deepEqual((await f.snapshot()).rows.applications.find(a=>a.id===previous.id),previous);
});
