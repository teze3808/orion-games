const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-midnight/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);



for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  run('variant='+v+';stage='+s+';resetPanel()');
  let wins=0;
  for(let n=0;n<=48;n++){
    const ok=run('tune('+n+');matches()');
    const local=new Date(Date.UTC(2026,11,31,12,30*n+[360+60*v,30+60*(v%5),-180-60*v][s]));
    assert.equal(ok,local.toISOString()==='2027-01-01T00:00:00.000Z');
    const label=(local.getUTCMonth()?'31 Dec':'1 Jan')+' · '+local.toISOString().slice(11,16);
    assert.equal(run('clock(24+tick+offsets()[stage])'),label);
    if(s===2)assert(el('board').innerHTML.includes('Clock dark'));
    wins+=ok;
  }
  assert.equal(wins,1);
}
run('variant=stage=0;resetPanel();tune(-1);tune(4.5);tune(49);tune(NaN)');
assert.equal(run('tick'),0);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('yearspark')"));
  blocked=i===2;run('tune(target())');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='yearspark').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 882 UTC and local date checks, invalid selections, reward and recovery');
