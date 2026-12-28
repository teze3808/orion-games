 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('momentum'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;



let stage=0, speed=0, hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
const foxMass=()=>[2,2,6][stage];
const chestMass=()=>[2,4,3][stage];
const chestSpeed=()=>(2+variant)*(stage===2?2:1);
const target=()=>chestSpeed()*chestMass()/foxMass();
const net=()=>speed*foxMass()-chestSpeed()*chestMass();
const matches=()=>net()===0;
function resetPanel(){
  speed=hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function tune(n){
  if(solved||!Number.isInteger(n)||n<0||n>16)return;
  speed=n;
  checked=false;
  render();
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Frost Rail · Orion','冰霜鐵道 · Orion');
  byId('progress').textContent=t('Open clasps','已打開的鎖扣')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  byId('stageTitle').textContent=[t('Crystal Arch','水晶拱門'),t('Silver Tunnel','銀光隧道'),t('Palace Station','冰宮車站')][stage];
  const a=foxMass(), b=chestMass(), v=chestSpeed();
  byId('fox').textContent=t('Fox cart','狐狸車')+' · '+a+' kg → '+speed+' m/s';
  byId('reference').textContent=v+' m/s ← '+b+' kg · '+t('Treasure cart','寶箱車');
  const scale=48/Math.max(a*speed,b*v);
  byId('right').style.width=scale*a*speed+'%';
  byId('left').style.width=scale*b*v+'%';
  byId('reading').textContent=t('Fox','狐狸車')+' '+a*speed+' →   |   ← '+b*v+' '+t('Treasure','寶箱車')+' (kg·m/s)';
  byId('dial').value=speed;
  byId('dial').disabled=byId('reset').disabled=solved;
  byId('more').disabled=solved||speed===16;
  byId('less').disabled=solved||speed===0;
  byId('more').setAttribute('aria-label',t('Speed up by 1 m/s','加速 1 米每秒'));
  byId('less').setAttribute('aria-label',t('Slow down by 1 m/s','減速 1 米每秒'));
  byId('count').textContent=speed+' m/s';
  byId('feedback').textContent=solved?(complete?t('Perfect stop! The last clasp opens and a silver rail key shines inside.','剛好停下！最後的鎖扣打開了，箱內的銀車匙閃閃發亮。'):t('Both carts stop. A clasp opens!','兩節車卡都停下了，一個鎖扣打開了！')):
    !checked?'':net()<0?t('Rolling left. Try a faster fox cart.','車卡向左滑動，試試加快狐狸車。'):t('Rolling right. Try a slower fox cart.','車卡向右滑動，試試減慢狐狸車。');
  const clues=[
    t('Compare the two arrows. Can you make their lengths equal?','比較兩支箭嘴。你能把它們調成一樣長嗎？'),
    t('Multiply mass by speed. The treasure cart has ','質量乘以速率。寶箱車的動量大小為 ')+b+' × '+v+' = '+b*v+' kg·m/s',
    t('Fox cart speed','狐狸車速')+' · '+b*v+' ÷ '+a+' = '+target()+' m/s'
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Frostlink Sigil saved.','已儲存霜扣符印。');}
byId('dial').oninput=e=>tune(Number(e.target.value));
byId('less').onclick=()=>tune(speed-1);
byId('more').onclick=()=>tune(speed+1);
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('frostlink');render();if(solved&&stage<2)byId('next').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('frostlink');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('momentum',variant);
  savedVariant = OrionProgress.variant('momentum');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('momentum');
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
