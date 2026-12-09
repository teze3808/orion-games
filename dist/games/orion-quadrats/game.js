 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('quadrats'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,estimate=0,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){const m=2+variant;return {area:[20,30,40][stage],counts:stage===0?[m,m,m,m]:stage===1?[m-1,m,m,m+1]:[0,m,m,2*m]};}
function resetPanel(){estimate=0;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function setEstimate(n){if(solved||!Number.isInteger(n)||n<0||n>300||n%5!==0)return;estimate=n;checked=false;render();}
function calculated(){const q=challenge();return q.counts.reduce((a,b)=>a+b,0)/4*q.area;}
function matches(){return estimate===calculated();}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Moonfern Survey · Orion','月蕨調查庭 · Orion');
byId('progress').textContent=t('Surveys restored','已修復調查')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Garden ','花園 ')+(stage+1);
byId('target').textContent=t('Whole garden area: ','整個花園面積：')+q.area+' m²';
byId('samples').innerHTML=q.counts.map((n,i)=>'<div class="quadrat"><b>'+t('Plot ','樣方 ')+(i+1)+' · 1 m²</b><div class="plants" aria-hidden="true">'+Array(n).fill('<i>❧</i>').join('')+'</div><span>'+t('Plants: ','植株數：')+n+'</span></div>').join('');
byId('estimate').value=estimate;byId('estimate').disabled=solved;byId('estimateValue').textContent=estimate;
byId('measure').textContent=t('Your estimated total: ','你估計的總數：')+estimate+t(' plants',' 株');byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('Your calculation matches the sample-based estimate. The true total could differ!','你的計算符合樣本推算的估計值。真實總數可能不同！'):checked?t('Use all four plots, including empty ones, and scale their average to the whole garden.','使用全部四個樣方，包括空樣方，再按整個花園面積放大平均數。'):'';
const sum=q.counts.reduce((a,b)=>a+b,0);const clues=[t('Each plot covers 1 m². Combine every count, including zero.','每個樣方面積都是 1 m²。合計全部數量，包括零。'),t('Divide the total count by 4 to find plants per square metre, then multiply by the garden area.','把總數除以 4，得到每平方米的植株數，再乘以花園面積。'),sum+' ÷ 4 × '+q.area+' = '+calculated()+t(' plants estimated.',' 株（估計）。')];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Fieldwisdom Sigil saved.','已儲存田察符印。');}
byId('estimate').oninput=e=>setEstimate(Number(e.target.value));byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('fieldwisdom');render();if(solved&&stage<2)byId('next').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('fieldwisdom');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('quadrats',variant);
  savedVariant = OrionProgress.variant('quadrats');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('quadrats');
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
