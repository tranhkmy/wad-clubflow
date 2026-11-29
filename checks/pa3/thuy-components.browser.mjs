import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import { spawn, execFileSync } from 'node:child_process';
import { root } from './prepare-thuy-harness.mjs';
const results=[];const exceptions=[];const apiRequests=[];const processes=[];
const log=fs.openSync(path.join(root,'.tmp/thuy-browser-processes.log'),'w');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const output=path.join(root,'checks/pa3/thuy-components-browser.json');
let socket;
async function freePort(port) {
 const server=net.createServer();
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',resolve);});
 await new Promise(resolve=>server.close(resolve));
}
function launch(command,args,cwd=root){const child=spawn(command,args,{cwd,windowsHide:true,stdio:['ignore',log,log]});processes.push(child);return child;}
async function until(fn,message,timeout=12000){const end=Date.now()+timeout;while(Date.now()<end){try{if(await fn())return;}catch{}await delay(60);}throw new Error(message);}
let nextId=0;const pending=new Map();
function call(method,params={}) {return new Promise((resolve,reject)=>{const id=++nextId;const timer=setTimeout(()=>{pending.delete(id);reject(new Error(method+' timeout'));},12000);pending.set(id,{resolve,reject,timer});socket.send(JSON.stringify({id,method,params}));});}
async function evaluate(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.text+' '+(r.exceptionDetails.exception?.description??''));return r.result.value;}
function check(name,passed,details){results.push({name,passed:!!passed,details});console.log((passed?'PASS ':'FAIL ')+name);}
async function page(screen,variant='normal',width=1280){
 await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
 await call('Page.navigate',{url:`http://127.0.0.1:5181/.tmp/thuy-preview.html?screen=${screen}&variant=${variant}`});
 await until(()=>evaluate('Boolean(window.__thuyReady)'),screen+' did not mount');await delay(70);
}
async function click(text){await evaluate(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===${JSON.stringify(text)});if(!b)throw new Error('Missing button '+${JSON.stringify(text)});b.click();})()`);await delay(60);}
async function fill(label,value){await evaluate(`(()=>{const label=[...document.querySelectorAll('label')].find(l=>l.textContent.trim()===${JSON.stringify(label)});if(!label)throw new Error('Missing field');const e=document.getElementById(label.htmlFor);e.focus();const proto=e.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:e.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(e,${JSON.stringify(value)});e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));})()`);await delay(40);}
async function calls(){return evaluate('window.__calls');}
async function file(name){const doc=await call('DOM.getDocument');const node=await call('DOM.querySelector',{nodeId:doc.root.nodeId,selector:'input[type=file]'});await call('DOM.setFileInputFiles',{nodeId:node.nodeId,files:[path.join(root,'.tmp',name)]});await delay(50);}
async function validApplication(){await fill('Full name','A test applicant');await fill('Student ID','test-id');await fill('Email','test@example.test');await fill('Motivation statement','A test motivation statement.');await file('thuy-cv.pdf');await evaluate('document.querySelector("input[type=checkbox]").click()');await delay(40);}
async function screenshot(name){const m=await call('Page.getLayoutMetrics');const r=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:m.cssContentSize.width,height:m.cssContentSize.height,scale:1}});const dir=path.join(root,'checks/pa3/screenshots');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,name),Buffer.from(r.data,'base64'));}
try {
 await freePort(5181);await freePort(9228);
 launch(process.execPath,[path.join(root,'client/node_modules/vite/bin/vite.js'),'--host','127.0.0.1','--port','5181','--strictPort'],path.join(root,'client'));
 await until(async()=>{const r=await fetch('http://127.0.0.1:5181/.tmp/thuy-preview.html');return r.ok;},'Vite unavailable');
 launch(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--disable-background-networking','--hide-scrollbars','--remote-debugging-port=9228','--user-data-dir='+path.join(root,'.tmp/thuy-chrome-profile'),'about:blank']);
 let target;
 await until(async()=>{const list=await(await fetch('http://127.0.0.1:9228/json')).json();target=list.find(t=>t.type==='page');return !!target;},'Chrome unavailable');
 socket=new WebSocket(target.webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true});});
 socket.addEventListener('message',e=>{const message=JSON.parse(e.data);if(message.id){const p=pending.get(message.id);if(!p)return;clearTimeout(p.timer);pending.delete(message.id);message.error?p.reject(new Error(JSON.stringify(message.error))):p.resolve(message.result);}else if(message.method==='Runtime.exceptionThrown')exceptions.push(message.params.exceptionDetails.exception?.description??message.params.exceptionDetails.text);else if(message.method==='Network.requestWillBeSent' && /\/api\//.test(message.params.request.url))apiRequests.push(message.params.request.url);});
 await call('Page.enable');await call('Runtime.enable');await call('Network.enable');
 for(const screen of ['public','editor','apply','list','detail','notifications'])for(const width of [360,768,1280]) {
  await page(screen,'long',width);
  const layout=await evaluate(`(()=>{const w=document.documentElement.clientWidth;const overflow=document.documentElement.scrollWidth>w;const clipped=[...document.querySelectorAll('main *')].filter(e=>!e.closest('.tf-table-wrap')&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().right>w+1).map(e=>e.tagName+':'+e.className);const small=[...document.querySelectorAll('button,a')].filter(e=>e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<44).map(e=>e.textContent);const unlabelled=[...document.querySelectorAll('input,textarea,select')].filter(e=>!document.querySelector('label[for="'+CSS.escape(e.id)+'"]')).map(e=>e.id);return {width:w,overflow,clipped,small,unlabelled,h1:document.querySelectorAll('h1').length,skippedHeadings:[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].some((h,i,a)=>i>0&&Number(h.tagName[1])>Number(a[i-1].tagName[1])+1)};})()`);
  check(`${screen} ${width}px layout/labels/targets`,layout.width===width&&!layout.overflow&&!layout.clipped.length&&!layout.small.length&&!layout.unlabelled.length&&layout.h1===1&&!layout.skippedHeadings,layout);
  if(width===360 || (screen==='editor'&&width===1280))await screenshot(`thuy-component-${screen}-${width}.png`);
 }
 for(const screen of ['public','editor','apply','list','detail','notifications']) {
  await page(screen,'loading');check(screen+' loading',await evaluate('document.body.textContent.includes("Loading")'));
  await page(screen,'error');await click('Retry');check(screen+' error Retry', (await calls()).retry===1);
 }
 for(const screen of ['public','apply','list','detail','notifications']) {
  await page(screen,'empty');check(screen+' meaningful empty',await evaluate('!!document.querySelector(".tf-alert") && !document.body.textContent.includes("undefined")'));
 }
 await page('editor','empty');await click('Publish Campaign');check('Invalid publish sends no callbacks and labels fields',(await calls()).save.length===0&&await evaluate('!!document.querySelector("input[aria-invalid=true]")'));
 await fill('Campaign name','Typed campaign name');check('Typing after validation retains field focus',await evaluate('document.activeElement.value === "Typed campaign name"'));
 await click('Add department');await click('Add position to department 1');check('Dynamic department/position rows are editable',await evaluate('!![...document.querySelectorAll("label")].find(l=>l.textContent==="Recruitment quota")'));
 await page('editor');await click('Remove position');await click('Save as Draft');check('Remove one position keeps other department IDs intact',(await calls()).save[0].departments[0].positions.length===0&&(await calls()).save[0].departments[1].positions[0].id==='communications-member');
 await page('editor','save-error');await fill('Campaign name','Keep this campaign name');await click('Save as Draft');check('Campaign API field error maps and input survives',await evaluate('document.body.textContent.includes("Quota needs correction.") && [...document.querySelectorAll("input")].some(e=>e.value==="Keep this campaign name") && !!document.querySelector("input[type=number][aria-invalid=true]")'));
 await page('editor','pending');await click('Save as Draft');await evaluate('document.querySelector("form").requestSubmit()');check('Campaign duplicate pending submit blocked',(await calls()).save.length===1);await evaluate('window.__resolveSave()');await delay(60);
 await page('editor');await fill('Campaign name','Preview API-backed campaign');await click('Preview Campaign');check('Preview uses saved response',(await calls()).save.length===1&&await evaluate('document.body.textContent.includes("Preview: Preview API-backed campaign")'));
 await page('editor','publish-error');await fill('Campaign name','Retain after publication error');await click('Publish Campaign');check('Publication error retains values and stays editable',(await calls()).publish.length===1&&await evaluate('document.body.textContent.includes("Publication rejected.") && [...document.querySelectorAll("input")].some(e=>e.value==="Retain after publication error")'));
 await page('editor');await click('Publish Campaign');check('Publish callback follows save and success disables editing',(await calls()).save.length===1&&(await calls()).publish.length===1&&await evaluate('[...document.querySelectorAll("button")].find(b=>b.textContent==="Publish Campaign").disabled'));
 await page('editor','confirmed');check('Confirmed campaign cannot mutate',await evaluate('[...document.querySelectorAll("button")].find(b=>b.textContent==="Save as Draft").disabled')&&(await calls()).save.length===0);
 await page('apply');await click('Submit application');check('Invalid application sends no callback',(await calls()).submit.length===0&&await evaluate('document.querySelectorAll("[aria-invalid=true]").length>=4'));
 await validApplication();await fill('Motivation statement',Array(301).fill('word').join(' '));await click('Submit application');check('301-word motivation rejected before callback',(await calls()).submit.length===0&&await evaluate('document.body.textContent.includes("Use at most 300 words.")'));
 await fill('Motivation statement',Array(300).fill('word').join(' '));await click('Submit application');check('Valid 300-word application submits contracted multipart and opens returned ID',(await calls()).submit.length===1&&(await calls()).submit[0].positionId==='design-member'&&(await calls()).open.includes('A03'));
 await page('apply');await validApplication();await file('thuy-cv.txt');await click('Submit application');check('Non-PDF rejected before callback',(await calls()).submit.length===0&&await evaluate('document.body.textContent.includes("Choose a PDF file")'));
 await file('thuy-large.pdf');await click('Submit application');check('Oversized CV rejected before callback',(await calls()).submit.length===0&&await evaluate('document.body.textContent.includes("no larger than 5 MB")'));
 await page('apply','submit-error');await validApplication();await click('Submit application');check('Application field error maps and keeps file/student values',await evaluate('document.body.textContent.includes("Please revise your motivation.") && document.querySelector("input[type=file]").files.length===1 && [...document.querySelectorAll("input")].some(e=>e.value==="A test applicant") && !!document.querySelector("textarea[aria-invalid=true]")'));
 await fill('Motivation statement','A revised motivation');check('Applicant typing keeps focus after server error',await evaluate('document.activeElement.tagName==="TEXTAREA"'));
 await page('apply','closed-error');await validApplication();await click('Submit application');check('Closed-campaign callback error preserves file and motivation',await evaluate('document.body.textContent.includes("This campaign is closed for applications.") && document.querySelector("input[type=file]").files.length===1 && document.querySelector("textarea").value==="A test motivation statement."'));
 await page('apply','pending');await validApplication();await click('Submit application');await evaluate('document.querySelector("form").requestSubmit()');check('Application duplicate pending submit blocked',(await calls()).submit.length===1);await evaluate('window.__resolveSubmit()');await delay(60);
 await page('apply','duplicate');check('Existing same-position record opens without submission',(await calls()).submit.length===0&&(await calls()).open.join()==='A01'&&await evaluate('!document.querySelector("form")'));
 await page('apply','slots-error');await click('Retry');check('Slot error Retry remains enabled',(await calls()).retry===1);
 await page('list');check('Own list keeps A01/A02 as two rows',await evaluate('document.querySelectorAll("tbody tr").length===2 && document.body.textContent.includes("2 applications")'));await fill('Search your applications','A02');check('Own search filters without API',await evaluate('document.querySelectorAll("tbody tr").length===1 && document.querySelector("tbody").textContent.includes("A02")'));
 await page('detail');check('Own detail renders published result, not private note',await evaluate('document.body.textContent.includes("Pass") && !document.body.textContent.includes("PRIVATE_TEST_NOTE") && document.body.textContent.includes("Room 1")'));
 check('No feature makes API requests without My adapters',apiRequests.length===0,apiRequests);
 check('No runtime exceptions',exceptions.length===0,exceptions);
} catch(error) {check('Browser run completed',false,error.stack);} finally {
 if(socket?.readyState===1){await Promise.race([call('Browser.close').catch(()=>{}),delay(1000)]);socket.close();}
 for(const child of processes.reverse())if(child.exitCode===null){try{if(process.platform==='win32')execFileSync('taskkill',['/PID',String(child.pid),'/T','/F'],{windowsHide:true,stdio:'ignore'});else child.kill();}catch{try{child.kill();}catch{}}}
 fs.closeSync(log);
 fs.writeFileSync(output,JSON.stringify({scope:'Component harness with contract-derived props and synthetic callbacks; not API/auth/router/main-flow verification',checks:results,exceptions,apiRequests,temporaryProcessesStopped:true},null,2)+'\n');
}
if(results.some(r=>!r.passed))process.exitCode=1;
