 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('hydraulics'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,area=1,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){const inputArea=[2,3,4][stage],inputForce=[10,18,24][stage],targetArea=3+(variant+stage)%6;return {inputArea,inputForce,target:inputForce*targetArea/inputArea};}
function output(){const q=challenge();return q.inputForce*area/q.inputArea;}
function stroke(){return 12*challenge().inputArea/area;}
function resetPanel(){area=1;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function setArea(n){if(solved||!Number.isInteger(n)||n<1||n>12)return;area=n;checked=false;render();}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Hydraulic Gatehouse · Orion','液壓閘樓 · Orion');
byId('progress').textContent=t('Gates calibrated','已校準閘門')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Gate ','閘門 ')+(stage+1);
byId('input').textContent=t('Input: ','輸入：')+q.inputForce+' N · '+q.inputArea+' cm²';byId('target').textContent=t('Required output force: ','所需輸出力：')+q.target+' N';
byId('area').value=area;byId('area').disabled=solved;byId('area').setAttribute('aria-valuetext',area+t(' square centimetres',' 平方厘米'));byId('areaValue').textContent=area+' cm²';byId('less').disabled=solved||area===1;byId('more').disabled=solved||area===12;byId('reset').disabled=solved;
byId('less').setAttribute('aria-label',t('Decrease output area by 1 square centimetre','輸出面積減少 1 平方厘米'));byId('more').setAttribute('aria-label',t('Increase output area by 1 square centimetre','輸出面積增加 1 平方厘米'));
byId('diagram').innerHTML='<svg viewBox="0 0 340 130" role="img" aria-label="'+t('Piston faces: input ','活塞端面：輸入 ')+q.inputArea+' cm²'+t(', output ','，輸出 ')+area+' cm²"><circle cx="85" cy="60" r="'+12*Math.sqrt(q.inputArea)+'" fill="#ddb76c"/><circle cx="255" cy="60" r="'+12*Math.sqrt(area)+'" fill="#70c9c3"/><text x="85" y="120" text-anchor="middle">'+q.inputArea+' cm²</text><text x="255" y="120" text-anchor="middle">'+area+' cm²</text></svg>';
byId('force').textContent=output()+' N';byId('travel').textContent=t('For a 12 cm input stroke, output travel ≈ ','輸入行程 12 厘米時，輸出行程約 ')+stroke().toFixed(1)+t(' cm.',' 厘米。');
byId('feedback').textContent=solved?t('The supporting force matches. The gate seal glows!','支撐力吻合，閘門封印亮起來了！'):checked?(output()<q.target?t('The output force is too small. Try a larger piston face.','輸出力太小，試試較大的活塞端面。'):t('The output force is too large for this calibration. Try a smaller face.','輸出力超過這次校準的目標，試試較小的端面。')):'';
const clues=[t('Keep the input unchanged and compare how output force changes with output area.','保持輸入不變，比較輸出面積改變時，輸出力如何改變。'),t('In this ideal model, input force ÷ input area equals output force ÷ output area.','這個理想模型中，輸入力 ÷ 輸入面積 = 輸出力 ÷ 輸出面積。'),q.target+' × '+q.inputArea+' ÷ '+q.inputForce+' = '+q.target*q.inputArea/q.inputForce+' cm²'];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Waterlift Sigil saved.','已儲存水舉符印。');}
byId('area').oninput=e=>setArea(Number(e.target.value));byId('less').onclick=()=>setArea(area-1);byId('more').onclick=()=>setArea(area+1);byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=output()===challenge().target;if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('waterlift');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('area').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('waterlift');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('hydraulics',variant);
  savedVariant = OrionProgress.variant('hydraulics');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('hydraulics');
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
