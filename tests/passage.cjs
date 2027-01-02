const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const window={};
vm.runInNewContext(fs.readFileSync('dist/shared/passage.js','utf8'),{window});
const {build,trace,paths,rotate,scramble}=window.OrionPassage;
assert.equal(rotate(3),6);
assert.equal(rotate(10),5);
assert.equal(trace(Array(9).fill(10)).won,true);
assert.equal(trace(Array(9).fill(5)).won,false);
let previous=-1;
for(let n=0;n<400;n++){
  const {index,tiles}=scramble(previous);
  assert.notEqual(index,previous);
  previous=index;
  assert(!trace(tiles).won);
  const path=paths[index],solution=build(path);
  for(const cell of path){
    for(let k=0;k<4 && tiles[cell]!==solution[cell];k++)tiles[cell]=rotate(tiles[cell]);
  }
  assert(trace(tiles).won);
  assert.deepEqual([...trace(tiles).lit],[...path]);
}
const registry={};
vm.runInNewContext(fs.readFileSync('dist/missions.js','utf8'),{window:registry});
const games=registry.ORION_MISSIONS.filter(m=>m.href);
assert(fs.existsSync('dist/'+games[0].href+games[0].cover));
for(const m of games){
  const html=fs.readFileSync('dist/'+m.href+'index.html','utf8');
  assert(html.includes('shared/passage.js') && html.indexOf('shared/passage.js')<html.indexOf('shared/discovery.js'));
}
