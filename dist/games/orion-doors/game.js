 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('doors'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;



let stage=0, pass=0, hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
const chosen=new Set();
const limit=()=>[2,5,100][stage];
function numbers(){
  if(stage<2)return Array.from({length:6},(_,i)=>1+variant*6+stage*36+i);
  const k=variant+2;
  return [k*k-1,k*k,k*k+1,(k+1)**2,90+variant,100];
}
function isOpen(n,last){
  let open=false;
  for(let i=1;i<=last;i++)if(n%i===0)open=!open;
  return open;
}
const answers=()=>numbers().filter(n=>isOpen(n,limit()));
const matches=()=>numbers().every(n=>chosen.has(n)===isOpen(n,limit()));
function resetPanel(){
  pass=hintDepth=0;
  chosen.clear();
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function tune(n){
  if(solved||!Number.isInteger(n)||n<0||n>limit())return;
  pass=n;
  render();
}
function pick(n){
  if(solved||!numbers().includes(n))return;
  if(chosen.has(n))chosen.delete(n);
  else chosen.add(n);
  checked=false;
  render();
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Hundred Doors · Orion','百門寶殿 · Orion');
  byId('progress').textContent=t('Key sets','鑰匙組')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  byId('goal').textContent=t('Open after pass '+limit()+'?','第 '+limit()+' 輪後哪些門開着？');
  byId('doors').innerHTML=numbers().map(n=>{
    const open=isOpen(n,pass);
    return '<span class="'+(open?'open':'')+'"><b>'+n+'</b>'+(open?t('Open','開'):t('Closed','關'))+'</span>';
  }).join('');
  numbers().forEach((n,i)=>{
    const key=byId('key'+i);
    key.textContent=n;
    key.setAttribute('aria-label',t('Key '+n,n+' 號鑰匙'));
    key.setAttribute('aria-pressed',String(chosen.has(n)));
    key.disabled=solved;
  });
  byId('count').textContent=pass+' / '+limit();
  byId('less').setAttribute('aria-label',t('Previous pass','上一輪'));
  byId('more').setAttribute('aria-label',t('Next pass','下一輪'));
  byId('dial').max=limit();
  byId('dial').value=pass;
  byId('dial').disabled=byId('reset').disabled=solved;
  byId('end').disabled=byId('more').disabled=solved||pass===limit();
  byId('less').disabled=solved||pass===0;
  byId('feedback').textContent=solved?(complete?t('The hundredth door swings wide! The fox finds a map of the next city district.','第一百扇門打開了！狐狸找到古城下一區的地圖。'):t('The keys turn together!','鑰匙一起轉動了！')):
    !checked?'':chosen.size?t('Check the numbers again at the last pass.','再看看最後一輪的門號。'):t('Choose some keys first.','先選擇鑰匙。');
  byId('finale').hidden=!complete;
  byId('finale').textContent=complete?t('Open across the whole palace · ','全殿開着的門 · ')+Array.from({length:100},(_,i)=>i+1).filter(n=>isOpen(n,100)).join(' · '):'';
  const clues=[
    t('Slide through the passes. Watch which doors change.','移動滑桿，看看每輪哪些門會改變。'),
    t('A door flips when its number divides evenly by the pass number. An odd number of flips leaves it open.','門號能被輪數整除時，門就會切換。切換奇數次後，門會開着。'),
    t('Take keys ','選擇鑰匙 ')+answers().join(' · ')
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Hundredfold Sigil saved.','已儲存百門符印。');}
byId('dial').oninput=e=>tune(Number(e.target.value));
byId('less').onclick=()=>tune(pass-1);
byId('more').onclick=()=>tune(pass+1);
byId('end').onclick=()=>tune(limit());
numbers().forEach((_,i)=>byId('key'+i).onclick=()=>pick(numbers()[i]));
byId('reset').onclick=()=>{if(!solved){chosen.clear();checked=false;render();}};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved){cluesOpen=false;pass=limit();}if(solved&&stage===2)saveFailed=!OrionProgress.earn('hundredfold');render();if(solved&&stage<2)byId('next').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('hundredfold');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('doors',variant);
  savedVariant = OrionProgress.variant('doors');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('doors');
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
