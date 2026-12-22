const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-bridges/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);

for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  run(`variant=${v};stage=${s};resetPanel()`);
  const {base,options,example,limit}=run('layout()');
  assert.equal(new Set([...base,...options]).size,base.length+6);
  assert(run('built=layout().example;matches()'));
  let wins=0;
  for(let mask=0;mask<64;mask++){
    const added=options.filter((_,i)=>mask>>i&1);
    const edges=[...base,...added];
    // Independent cut test: every partition needs at least two links.
    let ok=added.length<=limit;
    for(let set=1;set<32;set++){
      const side=c=>set>>(c.charCodeAt(0)-65)&1;
      if(edges.filter(([a,b])=>side(a)!==side(b)).length<2)ok=false;
    }
    if(ok)wins++;
    assert.equal(run('built='+JSON.stringify(added)+';matches()'),ok);
  }
  assert(wins>0&&wins<(limit===1?6:15));
}
run('variant=stage=0;resetPanel();toggle(-1);toggle(0);toggle(1)');
assert.equal(run('built.length'),1);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('linkspan')"));
  blocked=i===2;run('built=layout().example');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='linkspan').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 1152 bridge subsets, invalid selections, reward and recovery');
