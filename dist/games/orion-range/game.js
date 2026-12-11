 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('range'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,spread=0,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false,ordered=false;
function challenge(){const v=variant,m=2+v;return stage===0?[m+3,m,m+6+v,m+2,m+1]:stage===1?[-2-v,2,4+v,0,1]:[1+v,2+v,3+v,2+v,15+2*v];}
function resetPanel(){spread=0;hintDepth=0;solved=cluesOpen=saveFailed=checked=ordered=false;render();}
function setSpread(n){if(solved||!Number.isInteger(n)||n<0||n>30)return;spread=n;checked=false;render();}
function calculated(){const q=challenge();return Math.max(...q)-Math.min(...q);}
function matches(){return spread===calculated();}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Frostwatch Ledger · Orion','霜望紀錄冊 · Orion');
byId('progress').textContent=t('Records restored','已修復紀錄')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Record ','紀錄 ')+(stage+1);
byId('readings').setAttribute('aria-label',t('Temperature readings','溫度讀數'));
byId('readings').innerHTML=(ordered?[...q].sort((a,b)=>a-b):q).map(n=>'<span class="reading">'+n+' °C</span>').join('');
byId('order').textContent=ordered?t('Restore recorded order','恢復紀錄次序'):t('Arrange low to high','從低到高排列');byId('order').setAttribute('aria-pressed',String(ordered));
byId('spread').value=spread;byId('spread').disabled=solved;byId('spreadValue').textContent=spread+' °C';
byId('measure').textContent=t('Your proposed range: ','你提出的全距：')+spread+' °C';byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('Range restored! The frost crystal shines.','全距已修復！霜晶亮起了。'):checked?t('Look at both extremes. How far apart are the lowest and highest readings?','看看兩端數值。最低和最高讀數相距多少？'):'';
const lo=Math.min(...q),hi=Math.max(...q);const clues=[t('Arrange the readings to find the lowest and highest. Repeated readings still belong in the record.','排列讀數，找出最低和最高值。重複的讀數仍屬於紀錄。'),t('Range is highest minus lowest. If the lowest is below zero, include the distance on both sides of zero.','全距是最高值減最低值。若最低值小於零，要計算零兩邊的距離。'),hi+' − ('+lo+') = '+calculated()+' °C'];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Frostspan Sigil saved.','已儲存霜距符印。');}
byId('spread').oninput=e=>setSpread(Number(e.target.value));byId('reset').onclick=()=>{if(!solved)resetPanel();};byId('order').onclick=()=>{ordered=!ordered;render();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('frostspan');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('spread').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('frostspan');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('range',variant);
  savedVariant = OrionProgress.variant('range');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('range');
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
