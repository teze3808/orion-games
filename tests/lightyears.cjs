const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-lightyears/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);

for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  run(`variant=${v};stage=${s};resetPanel()`);
  const d=run('distance()');
  let wins=0;
  for(let y=2000;y<=2040;y++){
    const ok=run('tune('+y+');matches()');
    assert.equal(ok,[y-2010===d,2026-y===d,(y-2012)/2===d][s]);
    const percent=parseFloat(el('pulse').style.left);
    assert(percent>=0&&percent<=100);
    if(s===2&&y===2012+d)assert.equal(percent,100);
    if(ok)assert.equal(percent,s===0?100:0);
    wins+=ok;
  }
  assert.equal(wins,1);
}
run('variant=stage=0;resetPanel();tune(1999);tune(2001.5);tune(2041);tune(NaN)');
assert.equal(run('year'),2000);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('timebeam')"));
  blocked=i===2;run('tune(target())');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='timebeam').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 738 dates and signal positions, invalid selections, reward and recovery');
