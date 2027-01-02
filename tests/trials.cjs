const assert=require('node:assert/strict'),fs=require('node:fs');
global.window=global;
require('../dist/missions.js');
require('../dist/shared/trials.js');
const names=new Set(),solutions={};
for(const m of ORION_MISSIONS.filter(m=>m.href)){
 const id=m.href.split('/')[1].slice(6);
 const html=fs.readFileSync('dist/'+m.href+'index.html','utf8');
 if(!html.includes('shared/trials.js'))continue;
 const trial=OrionTrials[id];
 assert(trial,id);
 const en=trial((a,b)=>a),zh=trial((a,b)=>b);
 assert(!names.has(en.goal),id); names.add(en.goal);
 assert(/[\u3400-\u9fff]/.test(zh.goal),id);
 assert(!en.win(en.start),id);
 const queue=[[en.start,[]]],seen=new Set();
 for(let q=0;q<queue.length&&q<50000;q++){
   const [state,path]=queue[q],key=JSON.stringify(state);
   if(seen.has(key))continue;
   seen.add(key);
   if(en.win(state)){solutions[id]=path;break}
   const keys=g=>typeof g.keys==='function'?g.keys(state):g.keys;
   assert(keys(en).length&&keys(en).length===keys(zh).length,id);
   for(const g of [en,zh])assert(!/undefined|NaN|Infinity/.test(g.view(state)),id);
   for(let i=0;i<keys(en).length;i++){
     const next=en.move(state,i);
     assert.deepEqual(next,zh.move(state,i),id);
     assert.equal(key,JSON.stringify(state),id);
     assert.equal(en.win(next),zh.win(next),id);
     queue.push([next,[...path,i]]);
   }
 }
 assert(solutions[id],id);
}
assert.equal(names.size,Object.keys(OrionTrials).length);
if(process.argv[2]==='--paths')console.log(JSON.stringify(solutions));
else console.log('PASS',names.size,'distinct bilingual activities with reachable goals and immutable moves');
