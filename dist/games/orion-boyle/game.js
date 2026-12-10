 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('boyle'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,volume=6,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){const product=120+60*variant;return {initialVolume:6,initialPressure:product/6,target:product/[3,10,4][stage]};}
function resetPanel(){volume=6;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function setVolume(n){if(solved||!Number.isInteger(n)||n<1||n>12)return;volume=n;checked=false;render();}
function pressure(){const q=challenge();return q.initialPressure*q.initialVolume/volume;}
function matches(){const q=challenge();return q.target*volume===q.initialPressure*q.initialVolume;}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Cloudglass Chamber · Orion','雲晶氣室 · Orion');
byId('progress').textContent=t('Pressure locks restored','已修復氣壓鎖')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Chamber ','氣室 ')+(stage+1);
byId('target').textContent=t('Target pressure: ','目標壓力：')+q.target+' kPa';
byId('reference').textContent=t('Reference: 6 L at ','參考：6 L 時為 ')+q.initialPressure+' kPa';
byId('gas').style.height=(volume/12*100)+'%';
byId('volume').value=volume;byId('volume').disabled=solved;byId('volumeValue').textContent=volume+' L';
byId('measure').textContent=t('Current pressure: ','目前壓力：')+pressure().toFixed(1)+' kPa';byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('Pressure matched! The sapphire lock glows.','壓力吻合！藍寶石鎖亮起了。'):checked?(pressure()>q.target?t('Pressure is too high. Try giving the same gas more space.','壓力太高。試試給相同氣體更多空間。'):t('Pressure is too low. Try giving the same gas less space.','壓力太低。試試給相同氣體更少空間。')):'';
const answer=q.initialVolume*q.initialPressure/q.target;const clues=[t('Keep temperature and gas amount fixed. What happens to pressure when you make the space smaller?','保持溫度和氣體量不變。空間縮小時，壓力怎樣變化？'),t('For this ideal gas, pressure × volume stays constant. Compare the reference with your new reading.','對這理想氣體，壓力 × 體積保持不變。比較參考值和新讀數。'),t('Target volume: ','目標體積：')+q.initialPressure+' × 6 ÷ '+q.target+' = '+answer+' L'];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Breathspace Sigil saved.','已儲存氣域符印。');}
byId('volume').oninput=e=>setVolume(Number(e.target.value));byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('breathspace');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('volume').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('breathspace');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('boyle',variant);
  savedVariant = OrionProgress.variant('boyle');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('boyle');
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
