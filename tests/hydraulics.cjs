const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-hydraulics/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);


for(let v=0;v<6;v++)for(let st=0;st<3;st++){run(`variant=${v};stage=${st};resetPanel()`);const q=run('challenge()');for(let a=1;a<=12;a++){run('solved=false');run(`setArea(${a})`);const force=run('output()'),travel=run('stroke()');assert.equal(force*q.inputArea,q.inputForce*a);assert(Math.abs(travel*a-12*q.inputArea)<1e-9);assert(Math.abs(force*travel-q.inputForce*12)<1e-9);el('check').onclick();assert.equal(run('solved'),q.target*q.inputArea===q.inputForce*a);}}
run('stage=0;variant=0;resetPanel()');for(const n of [-1,0,1.5,13,NaN])run(`setArea(${n})`);assert.equal(run('area'),1);el('more').onclick();assert.equal(run('area'),2);el('reset').onclick();assert.equal(run('area'),1);assert.equal(el('clues').hidden,true);el('hint').onclick();el('close').onclick();assert.equal(el('clues').hidden,true);
run('OrionProgress.reset();variant=0;stage=0;resetPanel()');for(let st=0;st<3;st++){el('check').onclick();assert.equal(run('solved'),false);run('setArea(challenge().target*challenge().inputArea/challenge().inputForce)');el('check').onclick();if(st<2){assert.equal(run("OrionProgress.has('waterlift')"),false);el('next').onclick();}}
assert.equal(run("OrionProgress.has('waterlift')"),true);el('check').onclick();assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='waterlift').length"),1);blocked=true;el('retrySave').onclick();assert.equal(run('saveFailed'),true);blocked=false;el('retrySave').onclick();assert.equal(run('saveFailed'),false);const before=run('variant');el('replay').onclick();assert.notEqual(run('variant'),before);assert.equal(run("OrionProgress.has('waterlift')"),true);
console.log('PASS 216 hydraulic designs, pressure equality, volume and work conservation, bounds, hints, all-stage rewards, replay and failed-save recovery.');
