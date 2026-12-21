const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-salts/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);

const expected=[['11','11','11','11','11','11'],['12','21','12','21','13','21'],['23','32','23','32','23','32']];
for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  run(`variant=${v};stage=${s};resetPanel()`);
  for(let x=0;x<=6;x++)for(let y=0;y<=6;y++){
    const ok=run('counts=['+[x,y]+'];matches()');
    assert.equal(ok,String(x)+y===expected[s][v]);
    if(ok)assert.equal(run('net()'),0);
  }
}
run('variant=stage=0;resetPanel();adjust(0,-1);adjust(2,1);adjust(1,2)');
assert.deepEqual(Array.from(run('counts')),[0,0]);
run('counts=[2,2]');el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('sunmoon')"));
  blocked=i===2;run('counts=simplest()');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='sunmoon').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 882 tile settings, invalid selections, reward and recovery');
