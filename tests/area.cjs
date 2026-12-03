const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els=new Map(),storage=new Map(),events={};let blocked=false;
function el(id){if(!els.has(id))els.set(id,{style:{},classList:{toggle(){}},setAttribute(){},focus(){},parentElement:{classList:{toggle(){}}},querySelector(){return{focus(){}}}});return els.get(id)}
const c={document:{getElementById:el},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},addEventListener:(k,f)=>events[k]=f,OrionI18n:{t:a=>a,apply(){}}};c.window=c;vm.createContext(c);
for(const f of ['dist/shared/progress.js','dist/games/orion-area/game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const run=s=>vm.runInContext(s,c);



// Independent tile enumeration and exposed-edge counting.
function geometry(w,h){const cells=new Set();for(let x=0;x<w;x++)for(let y=0;y<h;y++)cells.add(x+','+y);let edge=0;for(const p of cells){const [x,y]=p.split(',').map(Number);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(!cells.has((x+dx)+','+(y+dy)))edge++;}return [cells.size,edge];}
const journeys=new Set();let count=0;
for(let v=0;v<6;v++){const journey=[];for(let st=0;st<3;st++){run(`variant=${v};stage=${st};resetPanel()`);const q=run('challenge()');journey.push(q);let wins=0;for(let w=1;w<=9;w++)for(let h=1;h<=9;h++){run(`solved=false;resize('width',${w});resize('height',${h})`);el('check').onclick();const [a,p]=geometry(w,h),correct=a===q.area&&p===q.perimeter;assert.equal(run('solved'),correct);wins+=correct;count++;}assert(wins>=1);}journeys.add(JSON.stringify(journey));}assert.equal(journeys.size,6);
run('variant=0;stage=0;resetPanel()');for(const n of [-1,0,10,1.5,NaN])run(`resize('width',${n})`);assert.equal(run('width'),1);el('hint').onclick();el('hint').onclick();assert.equal(run('hintDepth'),2);el('close').onclick();assert.equal(el('clues').hidden,true);
run('OrionProgress.reset();variant=0;stage=0;resetPanel()');for(let st=0;st<3;st++){run("resize('width',challenge().h);resize('height',challenge().w)");el('check').onclick();assert.equal(run('solved'),true);if(st<2){assert.equal(run("OrionProgress.has('tilebound')"),false);el('next').onclick();}}
assert.equal(run("OrionProgress.has('tilebound')"),true);el('check').onclick();assert.equal(run("OrionProgress.read().sigils.filter(x=>x==='tilebound').length"),1);blocked=true;el('retrySave').onclick();assert.equal(run('saveFailed'),true);blocked=false;el('retrySave').onclick();assert.equal(run('saveFailed'),false);const before=run('variant');el('replay').onclick();assert.notEqual(run('variant'),before);assert.equal(run("OrionProgress.has('tilebound')"),true);
console.log('PASS '+count+' courtyard designs via tile/edge enumeration, rotated solutions, bounds, hints, rewards, replay and save recovery.');
