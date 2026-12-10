const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-boyle/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);



let attempts=0;const journeys=new Set();for(let v=0;v<6;v++){const journey=[];for(let st=0;st<3;st++){run(`variant=${v};stage=${st};resetPanel()`);const q=run('challenge()');journey.push(q);let wins=0,last=Infinity;for(let n=1;n<=12;n++){run(`solved=false;setVolume(${n})`);const actual=run('pressure()');assert(actual<last);last=actual;assert(Math.abs(actual*n-q.initialPressure*6)<1e-9);el('check').onclick();const ratio=q.target/q.initialPressure;assert.equal(run('solved'),Math.abs(6/n-ratio)<1e-9);wins+=run('solved');attempts++;}assert.equal(wins,1);assert.equal(q.target>q.initialPressure,st!==1);}journeys.add(JSON.stringify(journey));}assert.equal(journeys.size,6);
run('variant=0;stage=0;resetPanel()');for(const n of [0,13,-1,1.5,NaN])run(`setVolume(${n})`);assert.equal(run('volume'),6);el('hint').onclick();el('hint').onclick();assert.equal(run('hintDepth'),2);el('close').onclick();assert.equal(el('clues').hidden,true);run('setVolume(5)');el('reset').onclick();assert.equal(run('volume'),6);assert.equal(run('hintDepth'),0);
run('OrionProgress.reset();variant=0;stage=0;resetPanel()');for(let st=0;st<3;st++){run(`setVolume(${[3,10,4][st]})`);el('check').onclick();assert.equal(run('solved'),true);if(st<2){assert.equal(run("OrionProgress.has('breathspace')"),false);el('next').onclick();}}
assert.equal(run("OrionProgress.has('breathspace')"),true);el('check').onclick();assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='breathspace').length"),1);blocked=true;el('retrySave').onclick();assert.equal(run('saveFailed'),true);blocked=false;el('retrySave').onclick();assert.equal(run('saveFailed'),false);const before=run('variant');el('replay').onclick();assert.notEqual(run('variant'),before);assert.equal(run("OrionProgress.has('breathspace')"),true);
run("OrionProgress.earn('future-sigil')");blocked=true;el('replay').onclick();assert.equal(run("OrionProgress.has('future-sigil')"),true);blocked=false;
console.log('PASS '+attempts+' gas states, independent pressure-ratio oracle, invariant pV, monotonicity, six journeys, bounds, hints, reward gates, replay and save recovery.');
