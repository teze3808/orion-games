const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-doors/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);



const state=Array(101).fill(false);
for(let p=0;p<=100;p++){
  if(p)for(let i=p;i<=100;i+=p)state[i]=!state[i];
  for(let n=1;n<=100;n++)assert.equal(run('isOpen('+n+','+p+')'),state[n]);
}
for(let n=1;n<=100;n++)assert.equal(state[n],Number.isInteger(Math.sqrt(n)));
for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  run('variant='+v+';stage='+s+';resetPanel()');
  assert.equal(new Set(run('numbers()')).size,6);
  assert(run('answers().length>0 && answers().length<6'));
  let wins=0;
  for(let mask=0;mask<64;mask++){
    wins+=run('chosen.clear();numbers().forEach((n,i)=>{if('+mask+' & (1<<i))chosen.add(n)});matches()');
  }
  assert.equal(wins,1);
}
run('variant=stage=0;resetPanel();pick(101);tune(-1);tune(1.5);tune(3);tune(NaN)');
assert.equal(run('pass+chosen.size'),0);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('hundredfold')"));
  blocked=i===2;run('answers().forEach(pick)');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='hundredfold').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 10100 door states and 1152 key sets, invalid selections, reward and recovery');
