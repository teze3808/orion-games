const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-colouring/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);

for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  run(`variant=${v};stage=${s};resetPanel()`);
  assert(!run('matches()'));
  assert(run('lights=example();matches()'));
  const count=run(`(()=>{
    let total=0;
    for(let n=0;n<limit()**6;n++){
      lights=Array.from({length:6},(_,i)=>1+Math.floor(n/limit()**i)%limit());
      if(matches())total++;
    }
    return total;
  })()`);
  assert.equal(count,[2,30,6][s]);
}
run('variant=stage=0;resetPanel()');
el('lamp0').onclick();el('lamp1').onclick();
assert.match(el('scan').textContent,/A–B/);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('glasswing')"));
  blocked=i===2;run('lights=example()');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='glasswing').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS all 9132 lantern assignments, clashes, award and recovery');
