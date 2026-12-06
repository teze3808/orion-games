 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('modulo'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,position=0,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){return stage===0?{start:2+variant,steps:3}:stage===1?{start:8+variant%4,steps:5+variant}:{start:variant,steps:24+variant};}
let walked=0;
function resetPanel(){position=0;walked=0;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function setPosition(n){if(solved||!Number.isInteger(n)||n<0||n>11)return;position=n;checked=false;render();}
function walk(){if(solved||walked>=challenge().steps)return;walked++;render();}
function matches(){const q=challenge();return position===(q.start+q.steps)%12;}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Twelve-Gate Observatory · Orion','十二門天文臺 · Orion');
byId('progress').textContent=t('Routes restored','已修復路線')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Route ','路線 ')+(stage+1);
byId('target').textContent=t('Start gate: ','起點門：')+q.start+t(' · Clockwise steps: ',' · 順時針步數：')+q.steps;
const probe=(q.start+walked)%12;
byId('ring').innerHTML=Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,x=150+110*Math.sin(a),y=150-110*Math.cos(a);return '<g><circle cx="'+x+'" cy="'+y+'" r="19" fill="'+(i===position?'#edc66f':'#1f3a50')+'" stroke="'+(i===probe?'#80f2dd':'#7d8b9a')+'" stroke-width="'+(i===probe?5:1)+'"/><text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" fill="'+(i===position?'#142332':'#fff')+'">'+i+'</text></g>';}).join('')+'<text x="150" y="150" text-anchor="middle" fill="#edc66f" font-size="40">↻</text>';
byId('position').value=position;byId('position').disabled=solved;byId('positionValue').textContent=position;
byId('measure').textContent=t('Walking marker: gate ','步行標記：第 ')+probe+t(' · Steps walked: ',' 號門 · 已走步數：')+walked+' / '+q.steps;
byId('walk').disabled=solved||walked>=q.steps;byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('The destination matches. The observatory seal shines!','終點符合，天文臺封印亮起來了！'):checked?t('The destination does not match yet. Try walking around the ring.','終點還未符合，試試沿圓環步行。'):'';
const clues=[t('One step goes to the next gate. From gate 11, the next gate is 0. Do not count the start as a step.','一步走到下一道門。從 11 號門再走一步是 0 號門。起點不算一步。'),t('Every 12 steps returns to the same gate. Add start and steps, then remove full groups of 12.','每走 12 步會回到同一道門。把起點號碼與步數相加，再減去完整的 12。'),t('The destination is gate ','終點是第 ')+((q.start+q.steps)%12)+t('.',' 號門。')];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Returnstar Sigil saved.','已儲存回星符印。');}
byId('walk').onclick=walk;
byId('position').oninput=e=>setPosition(Number(e.target.value));byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('returnstar');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('position').focus();};
byId('hint').onclick = () => {
  cluesOpen = true;
  hintDepth = Math.min(3,hintDepth + 1);
  render();
};
function closeClues() {
  cluesOpen = false;
  render();
  byId('hint').focus();
}
byId('close').onclick = closeClues;
window.addEventListener('keydown', e => { if (cluesOpen && e.key === 'Escape') closeClues(); });
byId('retrySave').onclick = () => {
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('returnstar');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('modulo',variant);
  savedVariant = OrionProgress.variant('modulo');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('modulo');
  if (savedVariant !== next || savedTarget !== current.hashTarget) {
    savedVariant = variant = next;
    savedTarget = current.hashTarget;
    stage = 0;
    resetPanel();
  } else render();
}
window.addEventListener('storage', e => {
  if (e.key === null || e.key === 'orion-expedition-progress-v1') syncProgress();
});
window.addEventListener('pageshow',syncProgress);
window.addEventListener('orion-language',render);
resetPanel();
OrionI18n.apply();
