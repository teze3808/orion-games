const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-sets/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);


for(let v=0;v<6;v++)for(let st=0;st<3;st++){
 run(`variant=${v};stage=${st};resetPanel()`);const q=run('challenge()');const a=q.a.reduce((m,i)=>m|(1<<i),0),b=q.b.reduce((m,i)=>m|(1<<i),0),expected=st===0?a&b:st===1?a|b:a&~b;
 for(let mask=0;mask<64;mask++){run(`solved=false;selected=${JSON.stringify(Array.from({length:6},(_,i)=>i).filter(i=>mask&(1<<i)))}`);el('check').onclick();assert.equal(run('solved'),mask===expected);}
}
run('stage=0;variant=0;resetPanel()');for(const bad of [-1,6,1.5,NaN])run(`choose(${bad})`);assert.equal(run('selected.length'),0);run('choose(1);choose(1)');assert.equal(run('selected.length'),0);run('selected=[1,1]');assert.equal(run('matches()'),false);
assert.equal(el('clues').hidden,true);el('hint').onclick();el('hint').onclick();assert.equal(run('hintDepth'),2);el('close').onclick();assert.equal(el('clues').hidden,true);
run('OrionProgress.reset();stage=0;variant=0;resetPanel()');
for(let st=0;st<3;st++){el('check').onclick();assert.equal(run('solved'),false);run('selected=answer()');el('check').onclick();if(st<2){assert.equal(run("OrionProgress.has('commonleaf')"),false);el('next').onclick();}}
assert.equal(run("OrionProgress.has('commonleaf')"),true);el('check').onclick();assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='commonleaf').length"),1);
blocked=true;el('retrySave').onclick();assert.equal(run('saveFailed'),true);blocked=false;el('retrySave').onclick();assert.equal(run('saveFailed'),false);
const before=run('variant');el('replay').onclick();assert.notEqual(run('variant'),before);assert.equal(run("OrionProgress.has('commonleaf')"),true);
console.log('PASS 1152 set selections, independent bitmask oracle, toggle/bounds, hints, reward gates, replay and save recovery.');
