const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-phases/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);



const states=[['111','011','001'],['122','112','111'],['112','012','011']];
for(let v=0;v<6;v++)for(let s=0;s<3;s++){
  const answer=[(v+1)%3,(v+2)%3,1][s];
  for(let mask=0;mask<8;mask++){
    run('variant='+v+';stage='+s+';resetPanel()');
    for(let i=0;i<3;i++)if(mask&(1<<i))el('test'+i).onclick();
    const fits=states[s].filter(row=>[0,1,2].every(i=>!(mask&(1<<i))||row[i]===states[s][answer][i]));
    for(let k=0;k<3;k++){
      el('pick'+k).onclick();
      assert.equal(run('matches()'),k===answer&&fits.length===1);
      for(let i=0;i<3;i++)assert.equal(run('phase('+k+','+i+')'),Number(states[s][k][i]));
    }
  }
}
run('variant=stage=0;resetPanel();act(-1,true);act(3,false);act(NaN,true)');
assert.equal(run('tests.size'),0);
assert.equal(run('choice'),-1);
el('check').onclick();assert(!run('solved'));
for(let i=0;i<3;i++){
  assert(!run("OrionProgress.read().sigils.includes('phasegem')"));
  blocked=i===2;run('[0,1,2].forEach(i=>act(i,true));act(target(),false)');el('check').onclick();
  if(!blocked)el('next').onclick();
}
assert(run('saveFailed'));
blocked=false;
el('retrySave').onclick();el('retrySave').onclick();
assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='phasegem').length"),1);
el('replay').onclick();
assert.notEqual(run('variant'),0);
console.log('PASS 432 evidence and label combinations, invalid selections, reward and recovery');
