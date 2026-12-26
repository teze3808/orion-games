 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('lightyears'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;



let stage=0, year=2000, hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
const distance=()=>[4+variant,8+(variant+2)%6,6+(variant+3)%6][stage];
const anchor=()=>[2010,2026,2012][stage];
const target=()=>anchor()+distance()*[1,-1,2][stage];
const matches=()=>year===target();
function resetPanel(){
  year=2000;
  hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function tune(n){
  if(solved||!Number.isInteger(n)||n<2000||n>2040)return;
  year=n;
  checked=false;
  render();
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Light-Year Letters · Orion','光年密函 · Orion');
  byId('progress').textContent=t('Letters stamped','已蓋章的信件')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  byId('stageTitle').textContent=[t('Dawn Beacon','晨光燈塔'),t('Silver Star','銀星'),t('Crystal Mirror','水晶鏡')][stage];
  const d=distance(),reverse=stage===1,round=stage===2;
  byId('reference').textContent=d+t(' light-years each way',' 光年（單程）');
  byId('event').textContent=[
    t('The beacon sent light in 2010.','燈塔在 2010 年發出光訊號。'),
    t('Starlight reached the city in 2026.','星光在 2026 年到達古城。'),
    t('The city sent light towards the mirror in 2012.','古城在 2012 年向鏡子發出光訊號。')
  ][stage];
  byId('start').textContent=round?t('City','古城'):reverse?t('Star','恆星'):t('Beacon','燈塔');
  byId('end').textContent=round?t('Mirror','鏡子'):t('City','古城');
  const elapsed=year-anchor()+(reverse?d:0),duration=d*(round?2:1);
  const step=Math.max(0,Math.min(duration,elapsed));
  byId('pulse').style.left=100*(step>d?2*d-step:step)/d+'%';
  byId('reading').textContent=elapsed<0?t('Waiting to send','尚未發出'):elapsed>duration?t('Already delivered','已經送達'):
    elapsed===duration?t('Arriving now','剛好到達'):elapsed===0?t('Leaving now','剛好發出'):
    round&&step===d?t('At the mirror','到達鏡子'):
    (step>d?t('Returning · ','回程 · '):t('Outbound · ','去程 · '))+step+t(' / ',' / ')+duration+t(' years travelled',' 年（已走時間／總時間）');
  byId('goal').textContent=[t('Find the arrival year','找出到達年份'),t('Find the year it left','找出發出年份'),t('Find the return year','找出返回年份')][stage];
  byId('ask').textContent=t('Move the year dial to follow the light. Stamp the exact year.','移動年份滑桿追蹤光訊號，為信件蓋上正確年份。');
  byId('dial').value=year;
  byId('dial').disabled=byId('reset').disabled=solved;
  byId('year').textContent=year;
  byId('feedback').textContent=solved?(complete?t('The mailbox opens! A map glows inside the first letter.','郵箱打開了！第一封信裏的地圖發出光芒。'):t('A golden stamp appears!','金色郵戳出現了！')):
    !checked?'':year<target()?t('Too early. Move forward.','太早了。試試較後的年份。'):t('Too late. Move back.','太遲了。試試較早的年份。');
  const clues=[
    t('Light travels one light-year in one year.','光在一年內走一光年。'),
    t('Try calculating ','試算一下 ')+anchor()+(reverse?' − ':' + ')+d+(round?' + '+d:''),
    t('Stamp this year · ','蓋上這個年份 · ')+target()
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Timebeam Sigil saved.','已儲存時光束符印。');}
byId('dial').oninput=e=>tune(Number(e.target.value));
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('timebeam');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('dial').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('timebeam');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('lightyears',variant);
  savedVariant = OrionProgress.variant('lightyears');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('lightyears');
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
