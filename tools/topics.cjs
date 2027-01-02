// Refresh the downloadable list from the same source as the mission map.
const fs=require('node:fs');
global.window=global;
require('../dist/missions.js');
require('../dist/shared/trials.js');
const rows=[['Game','遊戲','Topic','學習主題','Activity','活動','Link']];
for(const m of ORION_MISSIONS.filter(m=>m.href)){
 const trial=OrionTrials[m.href.split('/')[1].slice(6)];
 rows.push([m.english,m.title,...m.topic.split(' / '),trial?.((a,b)=>a).goal||m.storyEnglish,
   trial?.((a,b)=>b).goal||m.story,'https://orion-lost-city.teze3808.com/'+m.href]);
}
const csv=rows.map(row=>row.map(value=>'"'+value.replaceAll('"','""')+'"').join(',')).join('\n');
fs.writeFileSync('dist/orion-topics.csv','\uFEFF'+csv);
