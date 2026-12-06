import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createFixture } from '../test-support/fixture.mjs';
async function scenario(t){const f=await createFixture();t.after(()=>f.dispose());const login=await f.login({email:'exec@clubflow.test',password:'exec-demo'});assert.equal(login.response.status,200);return {...f,token:login.body.token};}
function field(r,body,key){assert.equal(r.status,400);assert.equal(body.error.code,'VALIDATION_ERROR');assert.equal(body.error.message,'Correct the highlighted fields.');assert.equal(typeof body.error.fields[key],'string');}
test('S1 NUL login input is rejected with a field error after a valid login control',async t=>{
 const f=await scenario(t);
 const bad=await f.login({email:'a\u0000@clubflow.test',password:'invalid-password'});field(bad.response,bad.body,'email');
 assert.equal((await f.login({email:'studenta@clubflow.test',password:'studenta-demo'})).response.status,200);
});
test('R1 NUL campaign and nested text fields return validation errors without changing a published campaign',async t=>{
 const f=await scenario(t);const route=f.base+'/api/campaigns/current';const baseline=await(await fetch(route)).json();assert.equal(baseline.campaign.status,'published');
 const c=baseline.campaign;const input={hostClubId:c.hostClub.id,name:c.name,description:c.description,instructions:c.instructions,opensAt:c.opensAt,closesAt:c.closesAt,departments:c.departments};
 for(const key of ['name','description','instructions','departments.0.name','departments.0.positions.0.title']){
  const body=structuredClone(input),parts=key.split('.');let target=body;for(const part of parts.slice(0,-1))target=target[part];target[parts.at(-1)]='value\u0000';
  const r=await fetch(route,{method:'PUT',headers:{Authorization:'Bearer '+f.token,'Content-Type':'application/json'},body:JSON.stringify(body)});field(r,await r.json(),key);
  assert.deepEqual(await(await fetch(route)).json(),baseline);
 }
});
