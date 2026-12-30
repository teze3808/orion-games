const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-dew/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);



for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  run('variant='+v+';stage='+s+';resetPanel()');
  const p=[12,18,8][s]+v;
  if(s===2)assert(!run('tune('+p+');matches()'));
  let wins=0;
  for(let n=25;n>=5;n--){
    const ok=run('tune('+n+');matches()');
    assert.equal(ok,n===[12,19,8][s]+v);
    assert.equal(el('reading').textContent.includes('Dew forms'),n<=p);
    wins+=ok;
  }
  assert.equal(wins,1);
}
run('variant=stage=0;resetPanel();tune(4);tune(7.5);tune(26);tune(NaN)');
assert.equal(run('temp'),25);
assert.equal(run('trials.size'),1);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('mistpearl')"));
  blocked=i===2;run('tune(point()+1);tune(target())');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='mistpearl').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 378 leaf temperatures and boundary evidence, invalid selections, reward and recovery');
