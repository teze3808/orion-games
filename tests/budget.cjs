const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-budget/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);



let attempts=0;const journeys=new Set();for(let v=0;v<6;v++){const journey=[];for(let st=0;st<3;st++){run(`variant=${v};stage=${st};resetPanel()`);const q=run('challenge()');journey.push(q);let wins=0;for(let n=0;n<=30;n++){run(`solved=false;setRelease(${n})`);const tokens=Array(q.start+q.inflow).fill(1);tokens.splice(0,q.evap+n);assert.equal(run('remaining()'),tokens.length);assert.equal(tokens.length+q.evap+n,q.start+q.inflow);assert(tokens.length>=0&&tokens.length<=60);el('check').onclick();assert.equal(run('solved'),tokens.length===q.target);wins+=run('solved');attempts++;}assert.equal(wins,1);}journeys.add(JSON.stringify(journey));}assert.equal(journeys.size,6);
run('variant=0;stage=0;resetPanel()');for(const n of [-1,31,1.5,NaN])run(`setRelease(${n})`);assert.equal(run('release'),0);el('hint').onclick();el('hint').onclick();assert.equal(run('hintDepth'),2);el('close').onclick();assert.equal(el('clues').hidden,true);run('setRelease(5)');el('reset').onclick();assert.equal(run('release'),0);assert.equal(run('hintDepth'),0);
run('OrionProgress.reset();variant=0;stage=0;resetPanel()');for(let st=0;st<3;st++){run(`setRelease(${[15,10,20][st]})`);el('check').onclick();assert.equal(run('solved'),true);if(st<2){assert.equal(run("OrionProgress.has('waterledger')"),false);el('next').onclick();}}
assert.equal(run("OrionProgress.has('waterledger')"),true);el('check').onclick();assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='waterledger').length"),1);blocked=true;el('retrySave').onclick();assert.equal(run('saveFailed'),true);blocked=false;el('retrySave').onclick();assert.equal(run('saveFailed'),false);const before=run('variant');el('replay').onclick();assert.notEqual(run('variant'),before);assert.equal(run("OrionProgress.has('waterledger')"),true);
console.log('PASS '+attempts+' release plans, independent litre-token oracle, conservation, capacity bounds, six journeys, invalid values, hints, reward gates, replay and save recovery.');
