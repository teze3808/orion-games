const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-airship/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);



for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  let wins=0;
  for(let mask=0;mask<2**(s+2);mask++){
    run('variant='+v+';stage='+s+';resetPanel()');
    let at=run('island(0)');
    for(let i=0;i<s+2;i++){
      assert(!run('matches()'));
      const key=(mask>>i)&1;
      const row=el('routes').innerHTML.split('<tr').find(r=>r.includes('▶ '+at));
      at=row.split('<td>')[key+1][0];
      run('fly('+key+')');
      assert.equal(run('island(position())'),at);
    }
    const ok=run('matches()');
    assert.equal(ok,at===el('goal').textContent.split(' ')[3]);
    wins+=ok;
    run('fly(1)');
    assert.equal(run('moves.length'),s+2);
    el('undo').onclick();
    assert.equal(run('moves.length'),s+1);
  }
  assert.equal(wins,1);
}
run('variant=stage=0;resetPanel();fly(-1);fly(0.5);fly(2);fly(NaN)');
assert.equal(run('moves.length'),0);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('skytrail')"));
  blocked=i===2;run('for(let j=0;j<limit();j++)fly(forward(j))');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='skytrail').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 168 routes and displayed transitions, invalid selections, reward and recovery');
