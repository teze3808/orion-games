const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-transit/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);




const journeys=new Set();
for(let v=0;v<6;v++){
  for(let st=0;st<3;st++){
    run(`variant=${v};stage=${st};resetPanel()`);
    const {dips,missing}=run('challenge()');
    if(!st) journeys.add(dips.join());
    let wins=0;
    for(let p=1;p<=10;p++){
      const days=[];
      let day=dips[0];
      for(;day<=dips[2]+1;day+=p) if(day!==missing) days.push(day);
      for(let f=1;f<=36;f++){
        const ok=run(`period=${p};forecast=${f};matches()`);
        assert.equal(ok,days.join()===dips.join() && day===f);
        if(ok) wins++;
      }
    }
    assert.equal(wins,1);
  }
}
assert.equal(journeys.size,6);
run("variant=0;stage=0;resetPanel();adjust('period',11);adjust('forecast',1.5)");
assert.equal(run('period+forecast'),2);
el('hint').onclick();
assert.equal(run('hintDepth'),1);
for(const [p,f] of [[3,10],[5,17],[7,30]]){
  assert(!run("OrionProgress.has('starbeat')"));
  run(`adjust('period',${p});adjust('forecast',${f-1})`);
  el('check').onclick();
  assert(!run('solved'));
  blocked=p===7;
  run(`adjust('forecast',${f})`);
  el('check').onclick();
  assert(run('solved'));
  if(!blocked) el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();
el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='starbeat').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 6480 period and forecast pairs, missing days, reward gates and save recovery');
