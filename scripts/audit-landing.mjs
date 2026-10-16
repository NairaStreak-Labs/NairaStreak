import {connect} from './browser-cdp.mjs';import fs from 'node:fs';import assert from 'node:assert/strict';
const results=[];
for(const dark of [false,true])for(const glass of [true,false]){
 const page=await connect(390,900);
 await page.call('Page.addScriptToEvaluateOnNewDocument',{source:`window.__layoutShifts=[];new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__layoutShifts.push(e.value)}).observe({type:'layout-shift',buffered:true});`});
 await page.navigate();await page.evaluate(`if(document.body.classList.contains('dark')!==${dark})document.getElementById('landingDarkTogglePublic').click();document.getElementById('landingView').toggleAttribute('data-no-glass',${!glass});`);
 await new Promise(r=>setTimeout(r,500));
 const audit=await page.evaluate(`(()=>{
 const rgba=v=>{const x=v.match(/[\\d.]+/g)?.map(Number)||[0,0,0,0];return [x[0],x[1],x[2],x[3]??1];};
 const over=(f,b)=>[0,1,2].map(i=>f[i]*f[3]+b[i]*(1-f[3])).concat(1);
 function background(el){const path=[];for(let p=el;p;p=p.parentElement)path.unshift(p);return path.reduce((b,p)=>over(rgba(getComputedStyle(p).backgroundColor),b),[255,255,255,1]);}
 function lum(c){const r=c.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return r[0]*.2126+r[1]*.7152+r[2]*.0722;}
 fieldError('simGoalAmount','Enter a positive amount.');
 const pairs=new Map(),walker=document.createTreeWalker(document.getElementById('landingView'),NodeFilter.SHOW_TEXT);
 let node;while(node=walker.nextNode()){
  const el=node.parentElement;if(!node.textContent.trim()||!el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})||el.closest('svg'))continue;
  const style=getComputedStyle(el),bg=background(el),fg=over(rgba(style.color),bg),ratio=(Math.max(lum(fg),lum(bg))+.05)/(Math.min(lum(fg),lum(bg))+.05);
  const key=fg.slice(0,3).map(Math.round).join(',')+' / '+bg.slice(0,3).map(Math.round).join(',');
  if(!pairs.has(key))pairs.set(key,{foreground:fg.slice(0,3),background:bg.slice(0,3),ratio,text:node.textContent.trim().slice(0,70)});
 }
 for(const el of document.querySelectorAll('#landingView input')){
  const bg=background(el),fg=over(rgba(getComputedStyle(el).color),bg),ratio=(Math.max(lum(fg),lum(bg))+.05)/(Math.min(lum(fg),lum(bg))+.05);
  pairs.set('input '+el.id,{foreground:fg.slice(0,3),background:bg.slice(0,3),ratio,text:'Input '+el.id});
 }
 fieldError('simGoalAmount','');
 return {pairs:[...pairs.values()],cls:window.__layoutShifts.reduce((a,b)=>a+b,0),shifts:window.__layoutShifts};})()`);
 assert.deepEqual(audit.pairs.filter(p=>p.ratio<4.5),[],`contrast ${dark} ${glass}`);assert.equal(audit.cls,0);
 results.push({theme:dark?'dark':'light',glass,...audit});await page.close();
}
// Story and final reduced-motion windows remain understandable with page scripts disabled.
const nojs=await connect(390,900);await nojs.call('Emulation.setScriptExecutionDisabled',{value:true});await nojs.call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await nojs.navigate();
const staticState=await nojs.evaluate(`({h1:document.querySelector('#heroSection h1').textContent,visibleChapters:[...document.querySelectorAll('.story-step')].filter(e=>e.checkVisibility()).length,windowOpacity:getComputedStyle(document.querySelector('.window-light')).opacity,caption:getComputedStyle(document.querySelector('.example-final-count')).display,simulatorFallback:!!document.querySelector('noscript')})`);
assert.equal(staticState.visibleChapters,4);assert.equal(staticState.windowOpacity,'1');assert.equal(staticState.caption,'inline');await nojs.close();
// Force CSS animation support off in JS plus native animation off in styles to exercise the fallback.
const fallback=await connect(390,900);await fallback.call('Page.addScriptToEvaluateOnNewDocument',{source:`const supportsCSS=CSS.supports.bind(CSS);CSS.supports=(a,b)=>a==='animation-timeline'?false:supportsCSS(a,b);`});await fallback.navigate();
await fallback.evaluate(`document.styleSheets[document.styleSheets.length-1].insertRule('#landingView .house-tilt,#landingView .scene-ground,#landingView .scene-backdrop{animation:none!important}',0);scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});NairaStreakStory.refresh();`);await new Promise(r=>setTimeout(r,100));
const fallbackState=await fallback.evaluate(`({progress:document.querySelector('.story-arc').style.getPropertyValue('--story-progress'),lit:document.querySelectorAll('.vault-window.is-lit').length})`);assert.equal(fallbackState.progress,'1');assert.equal(fallbackState.lit,7);await fallback.close();
// Keyboard focus and native scrolling remain usable without custom scroll interception.
const keyboard=await connect(390,900);await keyboard.navigate();
await keyboard.call('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
await keyboard.call('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
const focus=await keyboard.evaluate(`({tag:document.activeElement.tagName,outline:getComputedStyle(document.activeElement).outlineWidth})`);assert.equal(focus.tag,'A');assert.equal(focus.outline,'3px');
await keyboard.call('Input.dispatchKeyEvent',{type:'keyDown',key:'PageDown',code:'PageDown',windowsVirtualKeyCode:34});
await keyboard.call('Input.dispatchKeyEvent',{type:'keyUp',key:'PageDown',code:'PageDown',windowsVirtualKeyCode:34});
await new Promise(r=>setTimeout(r,150));assert.ok(await keyboard.evaluate('scrollY>0'));
await keyboard.close();
fs.writeFileSync('qa-report/landing-contrast-results.json',JSON.stringify({results,staticState,fallbackState,focus},null,2));console.log(JSON.stringify({contrastVariants:results.length,minimumRatio:Math.min(...results.flatMap(r=>r.pairs.map(p=>p.ratio))),cls:results.map(r=>r.cls),staticState,fallbackState}));
