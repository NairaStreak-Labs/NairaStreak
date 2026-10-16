import {connect} from './browser-cdp.mjs';import fs from 'node:fs';import assert from 'node:assert/strict';
const results=[];
for(const width of [375,390,768,1024,1440])for(const dark of [false,true]){
 const page=await connect(width,900);await page.call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
 await page.navigate();await page.evaluate(`if(document.body.classList.contains('dark')!==${dark})document.getElementById('landingDarkTogglePublic').click()`);
 await new Promise(r=>setTimeout(r,100));
 const metrics=await page.evaluate(`(()=>{const root=document.getElementById('landingView');return {height:root.scrollHeight,screens:root.scrollHeight/innerHeight,overflow:document.documentElement.scrollWidth>innerWidth,h1:root.querySelectorAll('h1').length,ctaBottom:document.getElementById('heroStartBtn').getBoundingClientRect().bottom,lit:root.querySelectorAll('.vault-window.is-lit').length,timeline:CSS.supports('animation-timeline','view()'),minimumTargets:[...root.querySelectorAll('button,a,input')].filter(e=>e.checkVisibility()).map(e=>({id:e.id||e.textContent.trim().slice(0,25),width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height})).filter(e=>e.width<43.99||e.height<43.99)};})()`);
 assert.equal(metrics.overflow,false,`${width} overflow`);assert.equal(metrics.h1,1);assert.ok(metrics.ctaBottom<900);assert.equal(metrics.lit,0);assert.deepEqual(metrics.minimumTargets,[]);
 for(const [name,position] of [['top',0],['middle',.5],['end',1]]){
  await page.evaluate(`scrollTo({top:(document.documentElement.scrollHeight-innerHeight)*${position},behavior:'instant'})`);await new Promise(r=>setTimeout(r,250));
  await page.screenshot(`qa-report/story-${width}-${dark?'dark':'light'}-${name}.png`);
 }
 // Existing ID handlers: hero/final CTA, auth switches, theme and simulator handoff.
 await page.evaluate(`document.getElementById('heroStartBtn').click()`);
 assert.equal(await page.evaluate(`!document.getElementById('authModal').classList.contains('hidden')&&!document.getElementById('authSignupView').classList.contains('hidden')`),true);
 await page.evaluate(`closeAuthModal();document.getElementById('finalStartBtn').click()`);
 assert.equal(await page.evaluate(`!document.getElementById('authSignupView').classList.contains('hidden')`),true);
 await page.evaluate(`closeAuthModal();document.getElementById('navSignInBtn').click()`);
 assert.equal(await page.evaluate(`!document.getElementById('authSigninView').classList.contains('hidden')`),true);
 await page.evaluate(`{closeAuthModal();const a=document.getElementById('simGoalAmount');a.value='0';a.dispatchEvent(new Event('input',{bubbles:true}));}`);
 assert.equal(await page.evaluate(`document.getElementById('simGoalAmount').getAttribute('aria-invalid')`),'true');
 await page.evaluate(`{const a=document.getElementById('simGoalAmount');a.value='70000';a.dispatchEvent(new Event('input',{bubbles:true}));document.getElementById('simGoalDate').value=NairaStreakCalc.addDays(NairaStreakCalc.dateKey(),70);document.getElementById('simGoalDate').dispatchEvent(new Event('change',{bubbles:true}));}`);
 assert.equal(await page.evaluate(`document.getElementById('simDailyVal').textContent`),'₦1,000');
 await page.evaluate(`document.getElementById('simApplyBtn').click()`);
 assert.equal(await page.evaluate(`!document.getElementById('authSignupView').classList.contains('hidden')`),true);
 assert.equal(await page.evaluate(`Number(JSON.parse(sessionStorage.getItem('nairastreak_draft_goal')).targetAmount)`),70000);
 await page.evaluate(`closeAuthModal();document.querySelector('#landingView').setAttribute('data-no-glass','');scrollTo({top:0,behavior:'instant'})`);
 const noGlass=await page.evaluate(`getComputedStyle(document.querySelector('.story-step')).backdropFilter`);assert.equal(noGlass,'none');
 await page.call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await page.evaluate(`NairaStreakStory.refresh()`);await new Promise(r=>setTimeout(r,60));
 assert.equal(await page.evaluate(`[...document.querySelectorAll('.window-light')].every(e=>getComputedStyle(e).opacity==='1')`),true);
 assert.equal(await page.evaluate(`getComputedStyle(document.querySelector('.house-tilt')).transform`),'none');
 assert.deepEqual(page.errors,[]);results.push({width,theme:dark?'dark':'light',...metrics,handlers:'PASS',noGlass,reducedMotion:'PASS'});await page.close();console.log(`Verified ${width} ${dark?'dark':'light'}`);
}
const small=await connect(375,667);await small.navigate();const short=await small.evaluate(`({height:document.getElementById('landingView').scrollHeight,screens:document.getElementById('landingView').scrollHeight/innerHeight,ctaBottom:document.getElementById('heroStartBtn').getBoundingClientRect().bottom})`);assert.ok(short.screens<=6);assert.ok(short.ctaBottom<667);await small.close();
fs.writeFileSync('qa-report/landing-browser-results.json',JSON.stringify({browser:'Chrome 154.0.8037.97 via CDP (not Playwright)',results,smallViewport:short},null,2));console.log(JSON.stringify({passed:results.length,smallViewport:short}));
