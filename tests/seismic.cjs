const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-seismic/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);

function permutations(a){
  return a.length?a.flatMap(i=>permutations(a.filter(j=>j!==i)).map(rest=>[i,...rest])):[[]];
}
const routes=[new Set(),new Set(),new Set()];
for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  run(`variant=${v};stage=${s};resetPanel()`);
  run('choose(-1);choose(9)');
  assert(!run('matches()'));
  const gaps=Array.from(run('records()'),x=>x.s-x.p);
  routes[s].add(gaps.join());
  assert.equal(new Set(gaps).size,s+3);
  for(const a of permutations([...gaps.keys()])){
    const valid=a.every((i,k)=>!k||gaps[i]>gaps[a[k-1]]);
    assert.equal(run('order=['+a+'];matches()'),valid);
  }
}
for(const set of routes)assert.equal(set.size,6);
run('variant=stage=0;resetPanel()');
el('station0').onclick();el('station0').onclick();assert.equal(run('order.length'),0);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('earthbeat')"));
  blocked=i===2;run('order=records().map((_,i)=>i).sort((a,b)=>records()[a].gap-records()[b].gap)');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='earthbeat').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 900 station orders, invalid selections, reward and save recovery');
