const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-modulo/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);



function destination(q){let x=q.start;for(let j=0;j<q.steps;j++)x=x===11?0:x+1;return x;}
let attempts=0;const journeys=new Set();for(let v=0;v<6;v++){const journey=[];for(let st=0;st<3;st++){run(`variant=${v};stage=${st};resetPanel()`);const q=run('challenge()');journey.push(q);let wins=0;for(let n=0;n<12;n++){run(`solved=false;setPosition(${n})`);el('check').onclick();assert.equal(run('solved'),n===destination(q));wins+=run('solved');attempts++;}assert.equal(wins,1);run('resetPanel()');for(let j=0;j<q.steps+2;j++)run('walk()');assert.equal(run('walked'),q.steps);assert.match(el('measure').textContent,new RegExp('gate '+destination(q)+' ·'));if(st===0)assert(q.start+q.steps<12);if(st===1)assert(q.start+q.steps>=12&&q.steps<12);if(st===2)assert(q.steps>=24);}journeys.add(JSON.stringify(journey));}assert.equal(journeys.size,6);
run('variant=0;stage=0;resetPanel()');for(const n of [-1,12,1.5,NaN])run(`setPosition(${n})`);assert.equal(run('position'),0);el('hint').onclick();el('hint').onclick();assert.equal(run('hintDepth'),2);el('close').onclick();assert.equal(el('clues').hidden,true);run('walk();setPosition(4)');el('reset').onclick();assert.equal(run('walked'),0);assert.equal(run('position'),0);
run('OrionProgress.reset();variant=0;stage=0;resetPanel()');for(let st=0;st<3;st++){run(`setPosition(${destination(run('challenge()'))})`);el('check').onclick();assert.equal(run('solved'),true);if(st<2){assert.equal(run("OrionProgress.has('returnstar')"),false);el('next').onclick();}}
assert.equal(run("OrionProgress.has('returnstar')"),true);el('check').onclick();assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='returnstar').length"),1);blocked=true;el('retrySave').onclick();assert.equal(run('saveFailed'),true);blocked=false;el('retrySave').onclick();assert.equal(run('saveFailed'),false);const before=run('variant');el('replay').onclick();assert.notEqual(run('variant'),before);assert.equal(run("OrionProgress.has('returnstar')"),true);
console.log('PASS '+attempts+' destinations, independent walking oracle, full circuits, bounds, hints, rewards, replay and save recovery.');
