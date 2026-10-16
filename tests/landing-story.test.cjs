const {test}=require('node:test');const assert=require('node:assert/strict'),fs=require('node:fs');
const story=require('../landing-story.js');const html=fs.readFileSync('index.html','utf8');
const start=html.indexOf('<main id="landingView"');const end=html.indexOf('id="authModal"',start);
const landing=html.slice(start,end);const contract=require('./fixtures/landing-contract.json');
test('every original landing ID and simulator data binding survives exactly once',()=>{
 for(const id of contract.ids){assert.equal([...landing.matchAll(new RegExp(`id="${id}"`,'g'))].length,1,id);}
 for(const attr of contract.dataAttributes)assert.ok(landing.includes(attr),attr);
 assert.equal([...landing.matchAll(/<h1\b/g)].length,1);
});
test('one exact example gives coherent day zero, daily pace and seven-day progress',()=>{
 const first=story.snapshot(0),last=story.snapshot(7);
 assert.equal(first.saved,0);assert.equal(first.percent,0);assert.equal(first.days,70);assert.equal(first.pace,1000);
 assert.equal(last.saved,7000);assert.equal(last.percent,10);assert.equal(last.remaining,63000);assert.equal(last.days,63);assert.equal(last.pace,1000);assert.equal(last.daysSaved,7);
 assert.equal(story.snapshot(Infinity).daysSaved,7);assert.equal(story.snapshot(-5).daysSaved,0);
});
test('story assets stay within budget, are served and are cached with the shell',()=>{
 const names=['landing-story.js','landing-story.css'];const bytes=names.reduce((n,p)=>n+fs.statSync(p).size,0);assert.ok(bytes<=30000);console.log(`Landing JS+CSS: ${bytes} bytes`);
 for(const name of names){assert.ok(html.includes(name));assert.ok(fs.readFileSync('sw.js','utf8').includes(name));assert.ok(fs.readFileSync('scripts/serve-test.cjs','utf8').includes(name));}
 assert.ok(landing.includes('aria-labelledby="vaultTitle vaultDescription"'));assert.equal([...landing.matchAll(/class="vault-window"/g)].length,7);
});

test('landing does not loosen CSP directives or add external script/font hosts',()=>{
 const policy=require('../vercel.json').headers[0].headers.find(h=>h.key==='Content-Security-Policy').value;
 assert.equal(policy.replace(/'sha256-[^']+'/g,'').split(/\s+/).join(' ').trim(),contract.cspWithoutHashes);
});
