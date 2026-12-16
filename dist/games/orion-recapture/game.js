 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('recapture'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,estimate=0,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){return {marked:10+variant*2,sample:[12,18,24][stage],seen:[6,6,4][stage]};}
function resetPanel(){estimate=0;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function setEstimate(n){if(solved||!Number.isInteger(n)||n<0||n>120)return;estimate=n;checked=false;render();}
function answer(){const q=challenge();return q.marked*q.sample/q.seen;}
function matches(){const q=challenge();return estimate*q.seen===q.marked*q.sample;}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Lanternwing Survey · Orion','燈翼調查所 · Orion');
byId('progress').textContent=t('Survey records restored','已修復調查紀錄')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Garden ','花園 ')+(stage+1);
byId('records').innerHTML=[[t('First sample: marked and released','首次樣本：標記後放回'),q.marked],[t('Second sample: all individuals','第二次樣本：所有個體'),q.sample],[t('Second sample: already marked','第二次樣本：已有標記'),q.seen]].map(([label,n])=>'<div class="entry"><b>'+label+'</b><span>'+n+'</span></div>').join('');
byId('sample').innerHTML=Array.from({length:q.sample},(_,i)=>'<span aria-hidden="true" class="'+(i<q.seen?'marked':'')+'">'+(i<q.seen?'✦':'○')+'</span>').join('');byId('sample').setAttribute('aria-label',t('Second sample: ','第二次樣本：')+q.seen+t(' marked out of ',' 個已有標記，共 ')+q.sample);
byId('estimate').value=estimate;byId('estimate').disabled=solved;byId('estimateValue').textContent=estimate;byId('reset').disabled=solved;
byId('measure').textContent=t('Marked share in the second sample: ','第二次樣本中的標記比例：')+q.seen+' / '+q.sample;
byId('feedback').textContent=solved?t('Estimate restored: ','估算已修復：')+estimate+t(' lanternwings. This is an estimate, not a complete count.',' 隻燈翼蟲。這是估算，不是完整點算。'):checked?(estimate<answer()?t('That estimate is too small for this sample proportion. Try a larger population.','按這個樣本比例推算，種群估計太小，試試較大的數量。'):t('That estimate is too large for this sample proportion. Try a smaller population.','按這個樣本比例推算，種群估計太大，試試較小的數量。')):'';
const clues=[t('Imagine the marked share in the second sample also represents the whole garden.','想像第二次樣本的標記比例，也代表整個花園的比例。'),t('Estimated population = first marked count × second sample size ÷ marked individuals seen again.','估計種群數量 = 首次標記數 × 第二次樣本總數 ÷ 再次見到的標記個體數。'),q.marked+' × '+q.sample+' ÷ '+q.seen+' = '+answer()];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Returnlight Sigil saved.','已儲存歸光符印。');}
byId('estimate').oninput=e=>setEstimate(Number(e.target.value));byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('returnlight');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('estimate').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('returnlight');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('recapture',variant);
  savedVariant = OrionProgress.variant('recapture');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('recapture');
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
