const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-momentum/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);


for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  run('variant='+v+';stage='+s+';resetPanel()');
  const a=[2,2,6][s],b=[2,4,3][s],u=(v+2)*(s===2?2:1);
  let wins=0;
  for(let n=0;n<=16;n++){
    const ok=run('tune('+n+');matches()');
    assert.equal(ok,n===[v+2,2*v+4,v+2][s]);
    assert.equal(run('net()'),a*n-b*u);
    const ratio=parseFloat(el('right').style.width)/parseFloat(el('left').style.width);
    assert(Math.abs(ratio-a*n/(b*u))<1e-9);
    wins+=ok;
  }
  assert.equal(wins,1);
}
run('variant=stage=0;resetPanel();tune(-1);tune(4.5);tune(17);tune(NaN)');
assert.equal(run('speed'),0);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('frostlink')"));
  blocked=i===2;run('tune(target())');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='frostlink').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 306 cart speeds and momentum ratios, invalid selections, reward and recovery');
