const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-volume/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);

for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  run(`variant=${v};stage=${s};resetPanel()`);
  assert(!run('matches()'));
  const [a,b,c]=run('plan()');
  for(let l=1;l<=5;l++)for(let w=1;w<=5;w++)for(let h=1;h<=5;h++){
    const valid=(s===2||l===a)&&(s!==0||w===b)&&l*w*h===a*b*c;
    assert.equal(run('dims=['+[l,w,h]+'];matches()'),valid);
  }
}
run('variant=stage=0;resetPanel();resize(0,5);resize(2,1.5);resize(2,6)');
assert.deepEqual(Array.from(run('dims')),[3,2,1]);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('jadeflight')"));
  blocked=i===2;run('dims=plan().slice()');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='jadeflight').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 2250 box settings, invalid dimensions, reward and recovery');
