const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-reefs/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);

const journeys=new Set();
for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  run(`variant=${v};stage=${s};resetPanel()`);
  const data=run('rows()');
  if(!s)journeys.add(JSON.stringify(data));
  for(const row of data)assert.equal(row.reduce((a,b)=>a+b),12);
  const wanted=[[1,3],[0,3],[2]][s].map(i=>(i-v-s+12)%4);
  for(let mask=0;mask<16;mask++){
    const picks=[0,1,2,3].filter(i=>mask>>i&1);
    assert.equal(run('chosen='+JSON.stringify(picks)+';matches()'),picks.length===wanted.length&&wanted.every(i=>picks.includes(i)));
  }
}
assert.equal(journeys.size,6);
run('variant=stage=0;resetPanel();toggle(-1);toggle(4);toggle(1);toggle(1)');
assert.equal(run('chosen.length'),0);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('coralheart')"));
  blocked=i===2;run('chosen=targets()');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='coralheart').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 288 reef selections, invalid selections, reward and recovery');
