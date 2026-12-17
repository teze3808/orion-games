 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('transit'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;

let stage=0, period=1, forecast=1, hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;

function challenge(){
  const gap=3+(variant+2*stage)%6;
  const first=stage===0 ? 1 : 2;
  const dips=[first,first+gap,first+(stage===2?3:2)*gap];
  return {gap,dips,missing:stage===2?first+2*gap:null,next:dips[2]+gap};
}
function resetPanel(){
  period=forecast=1;
  hintDepth=0;
  solved=cluesOpen=saveFailed=checked=false;
  render();
}
function adjust(key,value){
  if(solved || !Number.isInteger(value) || value<1) return;
  if(key==='period' && value<=10) period=value;
  else if(key==='forecast' && value<=36) forecast=value;
  else return;
  checked=false;
  render();
}
function matches(){
  const q=challenge();
  return period===q.gap && forecast===q.next;
}
function plot({dips,missing}){
  const x=day=>12+300*day/(dips[2]+1);
  let path='', marks='';
  for(let day=0;day<=dips[2]+1;day++){
    const low=dips.includes(day);
    if(day===missing){
      marks+='<text x="'+x(day)+'" y="42">?</text>';
      continue;
    }
    path+=(day===0 || day-1===missing?'M':'L')+x(day)+' '+(low?62:14)+' ';
    if(low) marks+='<circle cx="'+x(day)+'" cy="62" r="4"/><text x="'+x(day)+'" y="84">'+day+'</text>';
  }
  byId('curve').innerHTML='<path d="'+path+'"/>'+marks;
  byId('dates').textContent=t('Dips on days ','亮度下降的日子為第 ')+dips.join(' · ')+t('',' 天');
  byId('weather').textContent=missing?t('Clouds hid day ','雲層遮住了第 ')+missing+t('. One transit went unseen.',' 天的星光，漏看了一次凌日。'):t('Clear skies. Every transit was recorded.','天空晴朗，每次凌日都有紀錄。');
}
function render(){
  const q=challenge(),complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Starfall Clock · Orion','星影鐘 · Orion');
  byId('progress').textContent=t('Clock rings restored','已修復的鐘環')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  byId('stageTitle').textContent=t('Star ','恆星 ')+'ABC'[stage];
  plot(q);
  for(const [key,value] of Object.entries({period,forecast})){
    byId(key).value=value;
    byId(key).disabled=solved;
    byId(key+'Value').textContent=value;
  }
  byId('reset').disabled=solved;
  const ticks=[];
  for(let day=q.dips[0];day<=q.dips[2]+1;day+=period)ticks.push(day);
  byId('ticks').textContent=t('Clock ticks through the chart','圖中各次鐘響的日子')+' · '+ticks.join(' · ');
  byId('feedback').textContent=solved?
    t('The ring turns! Next transit on day ','鐘環轉動了！下次凌日在第 ')+q.next+t('.',' 天。'):
    !checked?'':period!==q.gap?
    t('Compare the ticks with the first two dips. Each dip needs one tick.','比較鐘聲和首兩次亮度下降的日子。每次下降對應一聲鐘響。'):
    t('The rhythm fits! Count one more orbit from the last dip.','節奏對了！從最後一次亮度下降再數一個公轉週期。');
  const clues=[
    t('Look for the time between dips. A cloudy day can hide a dip.','留意兩次亮度下降相隔多少天。雲層可能遮住一次下降。'),
    t('Subtract the first day from the second. Add that gap to the last dip.','用第二次下降的日數減去第一次的日數，再把相隔的天數加到最後一次下降的日數上。'),
    q.dips[1]+' − '+q.dips[0]+' = '+q.gap+'  ·  '+q.dips[2]+' + '+q.gap+' = '+q.next
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Starbeat Sigil saved.','已儲存星律符印。');}

for(const key of ['period','forecast']) byId(key).oninput=e=>adjust(key,Number(e.target.value));
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('starbeat');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('period').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('starbeat');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('transit',variant);
  savedVariant = OrionProgress.variant('transit');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('transit');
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
