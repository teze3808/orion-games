 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('dew'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;



let stage=0, temp=25, hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
const trials=new Set();
const point=()=>[12+variant,18+variant,8+variant][stage];
const target=()=>point()+Number(stage===1);
const wet=n=>n<=point();
const matches=()=>temp===target() && (stage!==2 || trials.has(point()+1));
function resetPanel(){
  temp=25;
  trials.clear();
  trials.add(temp);
  hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function tune(n){
  if(solved||!Number.isInteger(n)||n<5||n>25)return;
  temp=n;
  trials.add(n);
  checked=false;
  render();
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Dew Garden · Orion','晨露花園 · Orion');
  byId('progress').textContent=t('Key pieces','金匙碎片')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  byId('stageTitle').textContent=[t('Orchid Terrace','蘭花臺'),t('Mist Pool','霧池'),t('Sky Pavilion','凌雲閣')][stage];
  byId('reference').textContent=stage===2&&!solved?t('Dew point unknown','露點未知'):point()+t(' °C dew point',' °C 露點');
  const wetMax=Math.max(...Array.from(trials).filter(wet));
  const dryMin=Math.min(...Array.from(trials).filter(n=>!wet(n)));
  byId('strip').innerHTML=Array.from({length:21},(_,i)=>{
    const n=i+5, state=!trials.has(n)?'':wet(n)?'wet':'dry';
    return '<span class="'+state+(n===temp?' now':'')+'">'+n+'<br>'+(state==='wet'?'💧':state==='dry'?'☀':'·')+'</span>';
  }).join('');
  byId('reading').textContent=temp+' °C · '+(wet(temp)?t('Dew forms','結露'):t('Dry leaf','葉面乾燥'));
  byId('record').textContent=t('Trials · Warmest with dew ','試驗紀錄 · 結露的最高溫度 ')+(Number.isFinite(wetMax)?wetMax+' °C':'—')+t(' · Coolest dry ',' · 乾燥的最低溫度 ')+dryMin+' °C';
  byId('goal').textContent=[t('Find the warmest setting with dew','找出仍會結露的最高溫度'),t('Find the coolest setting that stays dry','找出仍能保持乾燥的最低溫度'),t('Test two neighbouring temperatures, one wet and one dry. Record the wet one.','試出兩個相差一度的溫度，一個結露，一個乾燥。記錄結露的溫度。')][stage];
  byId('dial').value=temp;
  byId('dial').disabled=byId('reset').disabled=solved;
  byId('more').disabled=solved||temp===25;
  byId('less').disabled=solved||temp===5;
  byId('more').setAttribute('aria-label',t('Warm by one degree Celsius','升高一攝氏度'));
  byId('less').setAttribute('aria-label',t('Cool by one degree Celsius','降低一攝氏度'));
  byId('count').textContent=temp+' °C';
  byId('feedback').textContent=solved?(complete?t('The golden key is whole! The chest opens to reveal a pearl of mist.','金匙拼好了！寶箱打開，露出一顆霧珠。'):t('A piece of the key glitters on the leaf!','金匙碎片在葉面閃閃發亮！')):
    !checked?'':temp>target()?t('Try a cooler leaf.','試試降低葉面溫度。'):temp<target()?t('Try a warmer leaf.','試試提高葉面溫度。'):t('Test one degree warmer, then come back.','先試高一度，再回到這個溫度。');
  const clues=[
    t('Cool the leaf and watch for the first drop.','降低葉面溫度，留意第一滴露珠。'),
    t('Dew starts at the dew point. One degree warmer is dry.','到達露點時開始結露，高一度就保持乾燥。'),
    (stage===2?t('Test ','先試 ')+(point()+1)+t(' °C, then ',' °C，再試 '):t('Set the leaf to ','把葉面調至 '))+target()+' °C'
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Mist Pearl Sigil saved.','已儲存霧珠符印。');}
byId('dial').oninput=e=>tune(Number(e.target.value));
byId('less').onclick=()=>tune(temp-1);
byId('more').onclick=()=>tune(temp+1);
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('mistpearl');render();if(solved&&stage<2)byId('next').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('mistpearl');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('dew',variant);
  savedVariant = OrionProgress.variant('dew');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('dew');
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
