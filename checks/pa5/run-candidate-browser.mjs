import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { randomBytes } from 'node:crypto';
import { loadConfig } from '../../server/src/config/env.mjs';
import { seedDatabase } from '../../server/db/seed.mjs';
import { startServer } from '../../server/src/start.mjs';
import { syntheticPdf } from '../../server/db/synthetic-pdf.mjs';
const root=process.cwd();fs.mkdirSync(path.join(root,'.tmp'),{recursive:true});const out=path.join(root,'checks/pa5'),screens=path.join(out,'screenshots');fs.mkdirSync(screens,{recursive:true});
const results=[],exceptions=[],external=[],responses=[];let socket,server,preview,chrome;const pending=new Map();let sequence=0;
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const check=(name,ok,details)=>{results.push({name,passed:!!ok,details});console.log((ok?'PASS ':'FAIL ')+name);if(!ok)throw new Error(name);};
async function until(fn,message,timeout=18000){const end=Date.now()+timeout;while(Date.now()<end){try{if(await fn())return;}catch{}await delay(80);}throw new Error(message);}
function call(method,params={}){return new Promise((resolve,reject)=>{const id=++sequence;const timer=setTimeout(()=>{pending.delete(id);reject(new Error(method+' timed out'));},18000);pending.set(id,{resolve,reject,timer});socket.send(JSON.stringify({id,method,params}));});}
async function evaluate(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value;}
const text=()=>evaluate('document.body.innerText');
const contains=s=>until(async()=> (await text()).includes(s),'Missing text: '+s);
async function go(route){await call('Page.navigate',{url:'http://127.0.0.1:5198'+route});await delay(180);}
async function click(label){await evaluate(`(()=>{const e=[...document.querySelectorAll('button'),...document.querySelectorAll('a')].find(e=>(e.getAttribute('aria-label')||e.textContent.trim())===${JSON.stringify(label)});if(!e||e.disabled)throw new Error('Missing/disabled action '+${JSON.stringify(label)});e.click();})()`);await delay(140);}
async function fill(label,value){await evaluate(`(()=>{const l=[...document.querySelectorAll('label')].find(e=>e.textContent.trim()===${JSON.stringify(label)});if(!l)throw new Error('Missing label '+${JSON.stringify(label)});const e=document.getElementById(l.htmlFor);const p=e.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:e.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(p,'value').set.call(e,${JSON.stringify(value)});e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));})()`);await delay(70);}
async function login(name){await go('/');await evaluate("sessionStorage.removeItem('clubflow.session')");await go('/sign-in');await contains('Password');await fill('Email',name+'@clubflow.test');await fill('Password',name+'-demo');await click('Sign in');await until(()=>evaluate("!!sessionStorage.getItem('clubflow.session')"),'Sign in did not complete: '+await text());}
async function screenshot(name,width=1280){await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});await delay(70);const layout=await evaluate('({width:innerWidth,scroll:document.documentElement.scrollWidth,h1:document.querySelectorAll("h1").length})');check(name+' layout',layout.scroll<=layout.width&&layout.h1===1,layout);await call('Page.bringToFront');const r=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});fs.writeFileSync(path.join(screens,name+'.png'),Buffer.from(r.data,'base64'));}
const config={...loadConfig(),port:0};const tokens=new Map();
async function api(route,method='GET',body,who='exec'){
 if(!tokens.has(who)){const r=await fetch('http://127.0.0.1:'+server.address().port+'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:who+'@clubflow.test',password:who+'-demo'})});tokens.set(who,(await r.json()).token);}
 const r=await fetch('http://127.0.0.1:'+server.address().port+route,{method,headers:{Authorization:'Bearer '+tokens.get(who),...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined});return {status:r.status,body:await r.json()};
}
try{
 await seedDatabase(config);server=await startServer(config);
 fs.writeFileSync(path.join(root,'.tmp/merged-preview.config.mjs'),`export default {preview:{proxy:{'/api':{target:'http://127.0.0.1:${server.address().port}'}}}};`);
 const log=fs.openSync(path.join(root,'.tmp/merged-browser-processes.log'),'w');
 preview=spawn(process.execPath,[path.join(root,'client/node_modules/vite/bin/vite.js'),'preview','--config',path.join(root,'.tmp/merged-preview.config.mjs'),'--host','127.0.0.1','--port','5198','--strictPort'],{cwd:path.join(root,'client'),windowsHide:true,stdio:['ignore',log,log]});
 await until(async()=> (await fetch('http://127.0.0.1:5198')).ok,'Built preview unavailable');
 chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-popup-blocking','--remote-debugging-port=9246','--user-data-dir='+path.join(root,'.tmp/pa5-candidate-chrome-profile'),'about:blank'],{windowsHide:true,stdio:['ignore',log,log]});
 let target;await until(async()=>{target=(await(await fetch('http://127.0.0.1:9246/json')).json()).find(t=>t.type==='page');return !!target;},'Chrome unavailable');
 socket=new WebSocket(target.webSocketDebuggerUrl);await once(socket,'open');
 socket.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);if(!p)return;clearTimeout(p.timer);pending.delete(m.id);m.error?p.reject(new Error(JSON.stringify(m.error))):p.resolve(m.result);}else if(m.method==='Runtime.exceptionThrown')exceptions.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text);else if(m.method==='Network.responseReceived'&&m.params.response.url.includes('/api/'))responses.push({path:new URL(m.params.response.url).pathname,status:m.params.response.status});else if(m.method==='Fetch.requestPaused'){const {requestId,request}=m.params;const url=new URL(request.url);const allowed=['127.0.0.1','localhost'].includes(url.hostname)||['data:','blob:','about:'].includes(url.protocol);if(!allowed)external.push(url.origin);void call(allowed?'Fetch.continueRequest':'Fetch.failRequest',allowed?{requestId}:{requestId,errorReason:'BlockedByClient'}).catch(()=>{});}});
 await call('Page.enable');await call('Runtime.enable');await call('Network.enable');await call('Fetch.enable',{patterns:[{urlPattern:'*',requestStage:'Request'}]});
 await go('/');await contains('ClubFlow Recruitment 2026');check('C1 public campaign',true);await screenshot('fixed-public-360',360);await screenshot('fixed-public-1280');
 await login('studenta');await contains('My applications');await contains('A01');check('C2 real sign in and C6 seeded own list', (await text()).includes('A01')&&(await text()).includes('A02')&&!(await text()).includes('A03'));
 await go('/apply/design-member');await contains('Submit application');await click('Submit application');await contains('Choose a PDF CV.');check('C5 invalid form remains editable',await evaluate('!!document.querySelector("input[type=file][aria-invalid=true]")'));
 await fill('Full name','Student A');await fill('Student ID','24120001');await fill('Email','studenta@clubflow.test');await fill('Motivation statement','I would like to contribute to the club through this position.');
 await evaluate('document.querySelector("input[type=checkbox]").click()');
 const doc=await call('DOM.getDocument');const node=await call('DOM.querySelector',{nodeId:doc.root.nodeId,selector:'input[type=file]'});
 fs.writeFileSync(path.join(root,'.tmp/rejected-cv.pdf'),'<html>not a PDF</html>');
 await call('DOM.setFileInputFiles',{nodeId:node.nodeId,files:[path.join(root,'.tmp/rejected-cv.pdf')]});
 const previousPosts=responses.filter(r=>r.path==='/api/campaigns/CF-2026-01/applications').length;
 await click('Submit application');await contains('Choose a valid PDF no larger than 5 MB.');
 check('Client refuses disguised HTML by actual bytes without submission',responses.filter(r=>r.path==='/api/campaigns/CF-2026-01/applications').length===previousPosts);
 fs.writeFileSync(path.join(root,'.tmp/index.js'),syntheticPdf('A04'));
 await call('DOM.setFileInputFiles',{nodeId:node.nodeId,files:[path.join(root,'.tmp/index.js')]});

 await click('Submit application');await contains('Application A04');check('C5 real PDF named index.js creates A04',true);await screenshot('fixed-own-a04-360',360);await screenshot('fixed-own-a04-1280');await click('Open CV');await until(()=>responses.some(r=>r.path==='/api/applications/A04/cv'&&r.status===200),'Own CV not opened');check('C6 protected uploaded CV opens',true);for(const info of (await call('Target.getTargets')).targetInfos)if(info.type==='page'&&info.targetId!==target.id)await call('Target.closeTarget',{targetId:info.targetId});
 await go('/apply/content-member');await contains('Application A01');check('C5 existing application opens A01',true);
 await login('studentb');await go('/applications/A01');await contains('This application is unavailable.');check('Foreign application hidden',true);
 await login('exec');await go('/exec/campaigns/current');await contains('Save as Draft');await click('Save as Draft');await contains('Draft saved.');await click('Publish Campaign');await contains('Campaign published.');check('C3 draft save and publication on Express',true);await screenshot('fixed-editor-1280');
 await go('/exec/campaigns/current/interview-setup');await contains('Save interview setup');await click('Save interview setup');await until(()=>responses.some(r=>r.path.endsWith('/interview-setup')&&r.status===200),'Setup save unavailable');check('C4 seeded setup loads and saves',true);
 await go('/exec/campaigns/current/applications');await contains('Open');for(const id of ['A01','A02','A04']){await click('Open application '+id);await contains('Shortlist Candidate');await click(id==='A04'?'Reject':'Shortlist Candidate');await delay(200);await click('Close details');}check('C7 independent screening through UI',true);
 const scheduleApi='/api/campaigns/CF-2026-01/schedule';
 const initialSetup=(await api('/api/campaigns/CF-2026-01/interview-setup')).body.setup;
 const setupBody={interviewDate:initialSetup.interviewDate,windowStart:initialSetup.windowStart,windowEnd:initialSetup.windowEnd,slotDurationMinutes:initialSetup.slotDurationMinutes,selectedRoomIds:initialSetup.selectedRoomIds,interviewerAssignments:initialSetup.interviewers.map(p=>({interviewerId:p.id,positionIds:p.positionIds,availabilitySlotIds:p.availabilitySlotIds}))};
 const unavailable=structuredClone(setupBody);unavailable.interviewerAssignments.find(p=>p.interviewerId==='int-comms').availabilitySlotIds=[];
 check('Prepare genuine unassignable setup through API',(await api('/api/campaigns/CF-2026-01/interview-setup','PUT',unavailable)).status===200);
 await go('/exec/campaigns/current/schedule');await contains('Generate Draft');await click('Generate Draft');await contains('No qualified interviewer and selected room share an available applicant slot.');
 check('UI displays the server Unassigned reason',true);await screenshot('fixed-unassigned-1280');
 await click('Approve & Confirm');await contains('The schedule cannot be confirmed yet.');check('UI displays refused confirmation with unassigned application', (await text()).includes('A02'));
 check('Restore interviewer availability through API',(await api('/api/campaigns/CF-2026-01/interview-setup','PUT',setupBody)).status===200);
 await go('/exec/campaigns/current/schedule');await contains('Generate Draft');await click('Generate Draft');await contains('Approve & Confirm');
 const adjacent=[{applicationId:'A01',interviewerId:'int-content',roomId:'R01',slotId:'slot-0900'},{applicationId:'A02',interviewerId:'int-comms',roomId:'R01',slotId:'slot-0920'}];
 const overlap=structuredClone(adjacent);overlap[1].slotId='slot-0900';overlap[1].roomId='R02';
 check('Persist genuine applicant overlap through API',(await api(scheduleApi,'PUT',{assignments:overlap})).status===200);
 await go('/exec/campaigns/current/schedule');await contains('A01 and A02 overlap for the same applicant.');check('UI displays actual 09:00 applicant conflict and both IDs',(await text()).includes('09:00')&&(await text()).includes('A02'));await screenshot('fixed-conflict-1280');
 await click('Approve & Confirm');await contains('The schedule cannot be confirmed yet.');check('UI displays refusal for conflicted confirmation',true);
 check('Resolve overlap through API',(await api(scheduleApi,'PUT',{assignments:adjacent})).status===200);
 await go('/exec/campaigns/current/schedule');await contains('Approve & Confirm');await click('Approve & Confirm');await contains('Confirmed');check('C8/C9 generate and confirm in UI',true);await screenshot('fixed-confirmed-schedule-360',360);await screenshot('fixed-confirmed-schedule-1280');
 await go('/exec/campaigns/current');await contains('read-only');check('Confirmed campaign editor locks',await evaluate('[...document.querySelectorAll("button")].find(e=>e.textContent==="Save as Draft").disabled'));
 await login('int-content');await go('/interviews/I01');await contains('Submit assessment');await click('Load CV');await until(()=>responses.some(r=>r.path==='/api/applications/A01/cv'&&r.status===200),'Assigned CV not opened');await fill('Assessment notes (1 to 1000 characters)','Clear examples and relevant experience.');await evaluate('document.querySelector("input[type=radio][value=pass]").click()');await click('Submit assessment');await until(async()=>!!(await api('/api/interviews/I01','GET',undefined,'int-content')).body.interview?.assessment,'Assessment not saved');check('C10 assigned CV and assessment through UI',true);
 await login('int-comms');await go('/interviews/I02');await contains('Submit assessment');await fill('Assessment notes (1 to 1000 characters)','Needs more concrete examples.');await evaluate('document.querySelector("input[type=radio][value=fail]").click()');await click('Submit assessment');await delay(250);
 await login('exec');await go('/exec/campaigns/current/results');await contains('Publish results');await until(()=>evaluate('document.querySelectorAll("tbody tr").length===4'),'Results rows missing');
 const rowIds=await evaluate('[...document.querySelectorAll("tbody tr")].map(r=>r.cells[0].textContent.trim())');
 for(const id of ['A01','A02','A03','A04']){await evaluate(`(()=>{const r=[...document.querySelectorAll('tbody tr')].find(r=>r.cells[0].textContent.trim()===${JSON.stringify(id)});const e=r.querySelector('select');Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set.call(e,${JSON.stringify(id==='A01'?'pass':'fail')});e.dispatchEvent(new Event('change',{bubbles:true}));})()`);await delay(80);await evaluate(`(()=>{const r=[...document.querySelectorAll('tbody tr')].find(r=>r.cells[0].textContent.trim()===${JSON.stringify(id)});r.querySelector('button').click();})()`);await delay(150);}
 await click('Publish results');await until(async()=>!!(await api('/api/campaigns/CF-2026-01/results')).body.publishedAt,'Results not published');check('C11 decisions and publication through UI',true);
 await login('studenta');await go('/notifications');await contains('application A04');check('C11 own notifications',!(await text()).includes('application A03'));await screenshot('fixed-notifications-360',360);await screenshot('fixed-notifications-1280');await go('/applications/A01');await contains('Published');check('C11 own confirmed interview and published result', (await text()).includes('Pass')&&(await text()).includes('Room 1')&&!(await text()).includes('Relevant writing experience.'));
 const port=server.address().port;server.closeAllConnections();await new Promise(resolve=>server.close(resolve));server=await startServer({...config,port});tokens.clear();await until(async()=>!!(await api('/api/campaigns/CF-2026-01/results')).body.publishedAt,'Restarted API unavailable');check('Restart without seed preserves publication',true);await go('/applications/A04');await contains('Application A04');check('Restart preserves uploaded application and session',true);
 server.closeAllConnections();await new Promise(resolve=>server.close(resolve));server=await startServer({...config,port,jwtSecret:randomBytes(48).toString('hex')});await go('/applications');await contains('Sign in');await contains('session');check('Rejected JWT clears browser session and asks sign-in',await evaluate("sessionStorage.getItem('clubflow.session')===null"));
 check('No browser runtime exceptions',exceptions.length===0,exceptions);check('Browser external traffic blocked by interception',true,{blocked:external.length});
}catch(error){try{console.log('PAGE '+await text());}catch{}results.push({name:'Walkthrough error',passed:false,message:error.message});console.log('FAIL '+error.message);process.exitCode=1;}
finally{fs.writeFileSync(path.join(out,'thuy-candidate-browser.json'),JSON.stringify({results,exceptions,external,responses},null,2)+'\n');try{if(socket){void call('Browser.close').catch(()=>{});socket.close();}}catch{}preview?.kill();chrome?.kill();if(server){server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}for(const p of pending.values())clearTimeout(p.timer);}
