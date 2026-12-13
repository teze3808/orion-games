 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('budget'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,release=0,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){const v=variant;return {start:[20,25,30][stage]+v,inflow:[10,8,20][stage]+v,evap:[0,3,5][stage],target:[15,20,25][stage]+v};}
function resetPanel(){release=0;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function setRelease(n){if(solved||!Number.isInteger(n)||n<0||n>30)return;release=n;checked=false;render();}
function remaining(){const q=challenge();return q.start+q.inflow-q.evap-release;}
function matches(){return remaining()===challenge().target;}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Rainkeeper’s Cistern · Orion','雨守者的蓄水池 · Orion');
byId('progress').textContent=t('Water records restored','已修復水量紀錄')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Record ','紀錄 ')+(stage+1);
byId('target').textContent=t('Required final storage: ','所需最終存水量：')+q.target+' L';
byId('records').innerHTML=[[t('Starting water','起始存水'),q.start],[t('Water entering','流入水量'),q.inflow],[t('Evaporation leaving','蒸發流出'),q.evap]].map(([label,n])=>'<div class="entry"><b>'+label+'</b><span>'+n+' L</span></div>').join('');
byId('water').style.height=(remaining()/60*100)+'%';byId('release').value=release;byId('release').disabled=solved;byId('releaseValue').textContent=release+' L';
byId('measure').textContent=t('Planned final storage: ','計劃的最終存水量：')+remaining()+' L';byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('Water balance restored! The jade seal shines.','水量平衡已修復！翡翠封印亮起了。'):checked?(remaining()>q.target?t('Too much remains. Try releasing more water.','餘水太多，試試增加放水量。'):t('Too little remains. Try releasing less water.','餘水太少，試試減少放水量。')):'';
const answer=q.start+q.inflow-q.evap-q.target;const clues=[t('Follow water across the cistern boundary: entering adds water; evaporation and release remove it.','追蹤水穿過蓄水池邊界：流入增加存水；蒸發和放水減少存水。'),t('Final storage = starting water + inflow − evaporation − release.','最終存水量 = 起始存水 + 流入 − 蒸發 − 放水。'),t('Release ','放水 ')+answer+' L: '+q.start+' + '+q.inflow+' − '+q.evap+' − '+answer+' = '+q.target+' L'];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Waterledger Sigil saved.','已儲存水帳符印。');}
byId('release').oninput=e=>setRelease(Number(e.target.value));byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('waterledger');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('release').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('waterledger');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('budget',variant);
  savedVariant = OrionProgress.variant('budget');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('budget');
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
