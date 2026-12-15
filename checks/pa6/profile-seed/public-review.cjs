const { chromium } = require(process.env.CLUBFLOW_PLAYWRIGHT || 'playwright');
const assert=require('node:assert/strict'); const fs=require('node:fs');
(async()=>{
const { createFixture } = await import('../../../server/test-support/fixture.mjs');
const fixture = await createFixture();
try {
const browser=await chromium.launch({channel:'msedge',headless:true});
const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
const results={source:'uncommitted working tree, 2026-12-15', database:'existing createFixture helper: randomized isolated schema and temporary synthetic CV files; disposed after review', runtime:process.version,base:'http://127.0.0.1:4173',checks:[],accessibility:[]};
const check=(name)=>{results.checks.push(name);console.log('PASS',name)};
await context.route('**/api/**', async route => {const target=fixture.base + new URL(route.request().url()).pathname + new URL(route.request().url()).search;const response=await route.fetch({url:target});await route.fulfill({response});});
await page.goto(results.base);await page.getByRole('heading',{name:'Find your people. Find your flow.'}).waitFor();await page.evaluate(()=>document.fonts.ready);
assert.equal(await page.locator('nav[aria-label="Primary navigation"] a').count(),3);assert.equal(await page.getByRole('button',{name:'Profile',exact:true}).count(),1);check('Exactly Home, Recruitment, About Us and separate Profile control');
assert.equal(await page.evaluate(()=>getComputedStyle(document.querySelector('.cf-header')).height),'80px');
assert.equal(await page.evaluate(()=>document.fonts.check('700 64px "DM Sans"')),true);check('Bundled DM Sans loaded; 80px desktop header');
await page.screenshot({path:'.tmp/public-design/clubflow-home-desktop.png',fullPage:true});
for (const width of [1440,768,390,320]) {
 await page.setViewportSize({width,height:900});
 for(const route of ['/','/recruitment','/about','/login']){
  await page.goto(results.base+route);await page.waitForTimeout(350);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),`overflow ${route} ${width}`);
  assert.equal(await page.locator('main h1').count(),1);
  await page.addScriptTag({path:process.env.CLUBFLOW_AXE || '.tmp/public-design/axe.min.js'});
  const a=await page.evaluate(()=>axe.run(document.querySelector('.cf-public'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}}));
  results.accessibility.push({route,width,violations:a.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))});
  if(a.violations.length)console.log('AXE',route,width,JSON.stringify(results.accessibility.at(-1)));
  if(width===390 || width===1440 && route!=='/')await page.screenshot({path:`.tmp/public-design/clubflow-${route.slice(1)||'home'}-${width}.png`,fullPage:true});
 }
 check(`No horizontal overflow and one main heading across public routes at ${width}px`);
}
await page.goto(results.base+'/');const menu=page.locator('.cf-mobile-toggle button');await menu.click();assert.equal(await menu.getAttribute('aria-expanded'),'true');await page.getByRole('navigation',{name:'Mobile primary navigation'}).getByRole('link',{name:'Recruitment',exact:true}).focus();await page.keyboard.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false');assert.equal(await menu.evaluate(e=>document.activeElement===e),true);check('Mobile menu Escape closes and restores toggle focus');
await menu.click();await page.getByRole('navigation',{name:'Mobile primary navigation'}).getByRole('link',{name:'About Us'}).click();assert.equal(await page.getByRole('button',{name:'Open menu'}).getAttribute('aria-expanded'),'false');check('Mobile navigation closes after selecting a route');
await page.setViewportSize({width:1440,height:1000});await page.goto(results.base+'/recruitment');await page.getByRole('heading',{name:'Different talents. One community.'}).waitFor();
const response=await fetch(fixture.base+'/api/campaigns/current');const live=await response.json();assert.equal(live.campaign.status,'published');check('Real Express published campaign loaded in built client');
for (const d of live.campaign.departments) {assert.ok((await page.locator('main').innerText()).includes(d.name));for(const p of d.positions)assert.ok((await page.locator('main').innerText()).includes(p.description))}check('Real departments, positions, descriptions rendered');
if(live.campaign.acceptingApplications){
 const first=live.campaign.departments.flatMap(d=>d.positions)[0];await page.getByRole('link',{name:`Apply for ${first.title}`,exact:true}).click();assert.equal(new URL(page.url()).pathname,'/login');assert.equal(new URL(page.url()).searchParams.get('next'),`/apply/${encodeURIComponent(first.id)}`);
 await page.getByLabel('Email',{exact:true}).fill('studentb@clubflow.test');await page.getByLabel('Password',{exact:true}).fill('studentb-demo');await page.getByRole('button',{name:'Sign in',exact:true}).click();await page.waitForURL('**/apply/'+encodeURIComponent(first.id));check('Real sign-in returns to selected position without submitting an application');
 await page.goto(results.base+'/applications');await page.getByRole('heading',{name:'My applications',exact:true}).waitFor();check('Existing authenticated applicant route remains reachable');
 await page.goto(results.base+'/recruitment');await page.getByRole('button',{name:'Profile',exact:true}).click();await page.getByRole('link',{name:'My workspace',exact:true}).waitFor();assert.equal(await page.getByRole('link',{name:'My workspace',exact:true}).count(),1);check('Signed-in public navigation exposes role workspace');
 await page.evaluate(()=>sessionStorage.clear());
}
// Response interception below demonstrates synthetic state handling only; no database writes.
let mode='error';let requestCount=0;const anonymous=[];
await page.route('**/api/campaigns/current',async route=>{requestCount++;anonymous.push(!route.request().headers().authorization);if(mode==='loading')await new Promise(r=>setTimeout(r,1000));if(mode==='error')return route.fulfill({status:500,json:{error:{message:'Synthetic campaign error',code:'INTERNAL_ERROR',fields:{}}}});if(mode==='empty')return route.fulfill({status:404,json:{error:{message:'Campaign not found.'}}});const body=structuredClone(live);if(mode==='draft'){body.campaign.status='draft';body.campaign.name='PRIVATE DRAFT MUST NOT RENDER'}if(mode==='closed')body.campaign.acceptingApplications=false;return route.fulfill({status:200,json:body});});
await page.goto(results.base+'/recruitment');await page.getByRole('alert').filter({hasText:'Synthetic campaign error'}).waitFor();mode='empty';await page.getByRole('button',{name:'Try again'}).click();await page.getByText('No published recruitment campaign is available.',{exact:false}).waitFor();check('Synthetic API error, retry, and no published campaign');
mode='draft';await page.reload();await page.getByText('No published recruitment campaign is available.',{exact:false}).waitFor();assert.ok(!(await page.locator('main').innerText()).includes('PRIVATE DRAFT'));check('Defensive published-status guard excludes a synthetic draft response');
mode='closed';await page.reload();await page.getByText('Applications are not currently open.',{exact:false}).first().waitFor();assert.equal(await page.getByRole('link',{name:/^Apply for/}).count(),0);assert.equal(await page.getByRole('button',{name:/Applications unavailable for/}).count(),live.campaign.departments.flatMap(d=>d.positions).length);check('Closed recruitment shows all roles with disabled apply controls');
mode='loading';await page.reload({waitUntil:'domcontentloaded'});await page.getByRole('status').filter({hasText:'Finding the latest opportunities'}).waitFor();check('Loading feedback is exposed to assistive technology');
await page.waitForTimeout(1200);assert.ok(anonymous.every(Boolean));check('Every intercepted public campaign request is anonymous');
assert.equal(await page.evaluate(()=>getComputedStyle(document.querySelector('.cf-button')).transitionDuration),'0s');check('Reduced-motion preference disables transitions');
assert.deepEqual(errors,[]);check('No browser JavaScript exceptions');
results.requestCount=requestCount;results.browserErrors=errors;fs.mkdirSync('checks/pa6/public-website',{recursive:true});fs.writeFileSync('checks/pa6/profile-seed/public-review.json',JSON.stringify(results,null,2));
await browser.close();
assert.ok(results.accessibility.every(a=>a.violations.length===0),'Accessibility violations found');
} finally { await fixture.dispose(); }
})().catch(e=>{console.error(e);process.exit(1)});
