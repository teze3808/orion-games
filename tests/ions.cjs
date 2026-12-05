const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-ions/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);



let attempts=0;const journeys=new Set();for(let v=0;v<6;v++){const journey=[];for(let st=0;st<3;st++){run(`variant=${v};stage=${st};resetPanel()`);const q=run('challenge()');journey.push(q);let wins=0;for(let n=0;n<=20;n++){run(`solved=false;setElectrons(${n})`);el('check').onclick();const charge=[...Array(q.p).fill(1),...Array(n).fill(-1)].reduce((a,b)=>a+b,0);assert.equal(run('solved'),charge===q.q);wins+=run('solved');attempts++;}assert.equal(wins,1);}assert.equal(new Set(journey.map(q=>q.q)).size,3);journeys.add(JSON.stringify(journey));}assert.equal(journeys.size,6);
run('variant=0;stage=0;resetPanel()');for(const n of [-1,21,1.5,NaN])run(`setElectrons(${n})`);assert.equal(run('electrons'),0);el('hint').onclick();el('hint').onclick();assert.equal(run('hintDepth'),2);el('close').onclick();assert.equal(el('clues').hidden,true);
run('OrionProgress.reset();variant=0;stage=0;resetPanel()');for(let st=0;st<3;st++){run('setElectrons(challenge().p-challenge().q)');el('check').onclick();assert.equal(run('solved'),true);if(st<2){assert.equal(run("OrionProgress.has('chargeglow')"),false);el('next').onclick();}}
assert.equal(run("OrionProgress.has('chargeglow')"),true);el('check').onclick();assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='chargeglow').length"),1);blocked=true;el('retrySave').onclick();assert.equal(run('saveFailed'),true);blocked=false;el('retrySave').onclick();assert.equal(run('saveFailed'),false);const before=run('variant');el('replay').onclick();assert.notEqual(run('variant'),before);assert.equal(run("OrionProgress.has('chargeglow')"),true);
console.log('PASS '+attempts+' charge settings, particle-sum oracle, six journeys, bounds, hints, rewards, replay and save recovery.');
