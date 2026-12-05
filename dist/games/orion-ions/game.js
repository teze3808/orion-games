 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('ions'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,electrons=0,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
const signed=n=>n>0?'+'+n:String(n);
function challenge(){return {p:6+variant,q:[0,1,-1][(stage+variant)%3]};}
function resetPanel(){electrons=0;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function setElectrons(n){if(solved||!Number.isInteger(n)||n<0||n>20)return;electrons=n;checked=false;render();}
function matches(){return challenge().p-electrons===challenge().q;}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Ion Lantern Chamber · Orion','離子燈室 · Orion');
byId('progress').textContent=t('Lanterns restored','已修復燈盞')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Lantern ','燈盞 ')+(stage+1);
byId('target').textContent=t('Fixed protons: ','固定質子數：')+q.p+t(' · Required charge: ',' · 目標電荷：')+signed(q.q)+' e';
byId('protons').innerHTML=Array(q.p).fill('<i>+</i>').join('');byId('negative').innerHTML=Array(electrons).fill('<i>−</i>').join('');byId('electrons').value=electrons;byId('electrons').disabled=solved;byId('electronValue').textContent=electrons;
byId('measure').textContent=t('Current charge: ','目前電荷：')+signed(q.p-electrons)+' e';byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('The charge matches. The lantern seal shines!','電荷符合，燈盞封印亮起來了！'):checked?t('The charge does not match yet. Try changing the electron count.','電荷還未符合，試試改變電子數量。'):'';
const clues=[t('Each proton contributes +1; each electron contributes −1, in elementary-charge units.','以基本電荷為單位，每個質子貢獻 +1，每個電子貢獻 −1。'),t('Net charge = proton count − electron count. Equal counts give zero charge.','淨電荷 = 質子數 − 電子數。數量相同，電荷就是零。'),t('Try ','試試 ')+(q.p-q.q)+t(' electrons.',' 個電子。')];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Chargeglow Sigil saved.','已儲存電輝符印。');}
byId('electrons').oninput=e=>setElectrons(Number(e.target.value));byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('chargeglow');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('electrons').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('chargeglow');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('ions',variant);
  savedVariant = OrionProgress.variant('ions');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('ions');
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
