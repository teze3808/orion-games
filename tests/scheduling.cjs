const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-scheduling/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);



function available(q,n){const occupied=new Set(q.busy.flatMap(([a,b])=>Array.from({length:b-a},(_,i)=>a+i)));return Array.from({length:q.duration},(_,i)=>n+i).every(x=>x>=0&&x<12&&!occupied.has(x));}
let attempts=0,touching=0,multiple=0;const journeys=new Set();for(let v=0;v<6;v++){const journey=[];for(let st=0;st<3;st++){run(`variant=${v};stage=${st};resetPanel()`);const q=run('challenge()');journey.push(q);let wins=0;for(let n=0;n<12;n++){run(`solved=false;setStart(${n})`);el('check').onclick();assert.equal(run('solved'),available(q,n));wins+=run('solved');if(available(q,n)&&q.busy.some(([a,b])=>n===b||n+q.duration===a))touching++;attempts++;}assert(wins>0);if(wins>1)multiple++;}journeys.add(JSON.stringify(journey));}assert.equal(journeys.size,6);assert(touching>0&&multiple>0);
run('variant=0;stage=0;resetPanel()');for(const n of [-1,12,1.5,NaN])run(`setStart(${n})`);assert.equal(run('startTime'),0);el('hint').onclick();el('hint').onclick();assert.equal(run('hintDepth'),2);el('close').onclick();assert.equal(el('clues').hidden,true);run('setStart(11)');el('check').onclick();assert.equal(run('solved'),false);assert.match(el('feedback').textContent,/closing/);el('reset').onclick();assert.equal(run('startTime'),0);
run('OrionProgress.reset();variant=0;stage=0;resetPanel()');for(let st=0;st<3;st++){const q=run('challenge()'),n=Array.from({length:12},(_,i)=>i).find(i=>available(q,i));run(`setStart(${n})`);el('check').onclick();assert.equal(run('solved'),true);if(st<2){assert.equal(run("OrionProgress.has('starappointment')"),false);el('next').onclick();}}
assert.equal(run("OrionProgress.has('starappointment')"),true);el('check').onclick();assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='starappointment').length"),1);blocked=true;el('retrySave').onclick();assert.equal(run('saveFailed'),true);blocked=false;el('retrySave').onclick();assert.equal(run('saveFailed'),false);const before=run('variant');el('replay').onclick();assert.notEqual(run('variant'),before);assert.equal(run("OrionProgress.has('starappointment')"),true);
console.log('PASS '+attempts+' start times, independent occupied-slot oracle, touching endpoints, multiple answers, bounds, hints, rewards, replay and save recovery.');
