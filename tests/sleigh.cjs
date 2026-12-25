const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-sleigh/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);

let ties=0;
for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  run(`variant=${v};stage=${s};resetPanel()`);
  const data=run('parcels()'),limit=run('capacity()');
  const cases=[];
  for(let mask=0;mask<2**data.length;mask++){
    const ids=[];let weight=0,score=0;
    data.forEach(([kg,n],i)=>{if(mask>>i&1){ids.push(i);weight+=kg;score+=n}});
    cases.push({ids,score:weight<=limit?score:-1});
  }
  const max=Math.max(...cases.map(c=>c.score));
  if(cases.filter(c=>c.score===max).length>1)ties++;
  for(const {ids,score} of cases)assert.equal(run('chosen='+JSON.stringify(ids)+';matches()'),score===max);
  assert(run('chosen=best().ids;matches()'));
}
assert(ties>0);
run('variant=stage=0;resetPanel();toggle(-1);toggle(4);toggle(1);toggle(1)');
assert.equal(run('chosen.length'),0);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('starparcel')"));
  blocked=i===2;run('chosen=best().ids');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='starparcel').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 672 parcel combinations, invalid selections, reward and recovery');
