const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-percent/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);


for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  run('variant='+v+';stage='+s+';resetPanel()');
  const total=parseInt(el('reference').textContent), pct=Number(el('goal').textContent.match(/[0-9]+/)[0]);
  let wins=0;
  for(let n=0;n<=total;n++){
    const ok=run('tune('+n+');matches()');
    assert.equal(ok,n*100===total*pct);
    assert.equal(el('grid').innerHTML.split('✿').length-1,n);
    assert.equal(el('grid').innerHTML.split('○').length-1,total-n);
    wins+=ok;
  }
  assert.equal(wins,1);
}
run('variant=stage=0;resetPanel();tune(-1);tune(4.5);tune(21);tune(NaN)');
assert.equal(run('lit'),0);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('lotuswake')"));
  blocked=i===2;run('tune(target())');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='lotuswake').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 18 lamp grids and percentages, invalid selections, reward and recovery');
