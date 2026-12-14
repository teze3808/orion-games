 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('ohm'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,resistance=1,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){const v=6+variant*2;return {voltage:stage===0?v:2*v,target:stage===2?4:2};}
function resetPanel(){resistance=1;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function setResistance(n){if(solved||!Number.isInteger(n)||n<1||n>18)return;resistance=n;checked=false;render();}
function current(){return challenge().voltage/resistance;}
function matches(){return resistance*challenge().target===challenge().voltage;}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Copperlight Workshop · Orion','銅光工坊 · Orion');
byId('progress').textContent=t('Copper locks opened','已開啟銅鎖')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Lock ','銅鎖 ')+(stage+1);
byId('target').textContent=t('Required current: ','所需電流：')+q.target+' A';byId('voltage').textContent=q.voltage+' V';
byId('brief').textContent=[t('Move the resistance control and watch the meter. Match the current on the lock.','移動電阻控制，觀察電流錶，配出銅鎖所需的電流。'),t('The voltage has doubled. Keep the same target current. What must change?','電壓加倍了。要保持相同目標電流，應改變甚麼？'),t('The voltage stays the same, but this lock needs twice the current.','電壓保持不變，但這道銅鎖需要兩倍電流。')][stage];
byId('resistance').value=resistance;byId('resistance').disabled=solved;byId('resistanceValue').textContent=resistance+' Ω';byId('reset').disabled=solved;
byId('measure').textContent=current().toFixed(2)+' A';byId('reading').style.width=(current()/32*100)+'%';byId('targetMarker').style.left=(q.target/32*100)+'%';
byId('feedback').textContent=solved?t('Current matched! The copper seal shines.','電流吻合！銅封印亮起了。'):checked?(current()>q.target?t('Current is too high. Try more resistance.','電流太高，試試增加電阻。'):t('Current is too low. Try less resistance.','電流太低，試試減少電阻。')):'';
const answer=q.voltage/q.target;const clues=[t('At the same voltage, more resistance gives less current.','在相同電壓下，電阻越大，電流越小。'),t('For this ideal resistor: current = voltage ÷ resistance. A means amperes; Ω means ohms.','這個理想電阻的電流 = 電壓 ÷ 電阻。A 是安培；Ω 是歐姆。'),t('Set ','設定 ')+answer+' Ω: '+q.voltage+' V ÷ '+answer+' Ω = '+q.target+' A'];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Copperflow Sigil saved.','已儲存銅流符印。');}
byId('resistance').oninput=e=>setResistance(Number(e.target.value));byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('copperflow');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('resistance').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('copperflow');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('ohm',variant);
  savedVariant = OrionProgress.variant('ohm');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('ohm');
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
