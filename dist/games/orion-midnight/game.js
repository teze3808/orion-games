 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('midnight'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;



let stage=0, tick=0, hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
// Each tick is half an hour from noon UTC on 31 December.
const offsets=()=>[12+2*variant,1+2*(variant%5),-6-2*variant];
const target=()=>24-offsets()[stage];
const matches=()=>tick===target();
function clock(n){
  const time=(Math.floor(n/2)%24).toString().padStart(2,'0')+(n%2?':30':':00');
  return (n<48?t('31 Dec','12月31日'):t('1 Jan','1月1日'))+' · '+time;
}
function zone(n){
  return 'UTC'+(n<0?'−':'+')+Math.floor(Math.abs(n)/2)+(n%2?':30':':00');
}
function resetPanel(){
  tick=hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function tune(n){
  if(solved||!Number.isInteger(n)||n<0||n>48)return;
  tick=n;
  checked=false;
  render();
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Midnight Relay · Orion','午夜接力 · Orion');
  byId('progress').textContent=t('Bells rung','已敲響的鐘')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  const names=[t('Dawn Bay','晨曦灣'),t('Pearl Hill','明珠山'),t('Star Port','星港')];
  const masked=stage===2&&!solved;
  byId('board').innerHTML=offsets().map((o,i)=>
    '<div class="'+(stage===i?'active':'')+'"><span>'+(stage===i?'🔔 ':'')+names[i]+'<small>'+zone(o)+'</small></span><strong>'+
    (masked&&i===2?t('Clock dark','時鐘熄滅'):clock(24+tick+o))+'</strong></div>').join('');
  byId('reading').textContent=solved?t('Local midnight confirmed.','已確認當地午夜時間。'):masked?t('The last clock has gone dark. Its UTC offset still works.','最後一座時鐘熄滅了，仍可用它的 UTC 時差推算。'):t('Move the dial to see the dates change.','移動滑桿，觀察日期的變化。');
  byId('goal').textContent=t('Ring the bell · ','敲鐘 · ')+names[stage];
  byId('dial').value=tick;
  byId('dial').setAttribute('aria-valuetext',clock(24+tick)+' UTC');
  byId('dial').disabled=byId('reset').disabled=solved;
  byId('more').disabled=solved||tick===48;
  byId('less').disabled=solved||tick===0;
  byId('more').setAttribute('aria-label',t('Forward thirty minutes','前進三十分鐘'));
  byId('less').setAttribute('aria-label',t('Back thirty minutes','後退三十分鐘'));
  byId('more').textContent=t('+30 min','+30 分鐘');
  byId('less').textContent=t('−30 min','−30 分鐘');
  byId('count').textContent=clock(24+tick);
  byId('feedback').textContent=solved?(complete?t('Happy New Year! The globe opens and a star compass rises from the pearl.','新年快樂！地球儀打開了，星光羅盤從霧珠中升起。'):t('Midnight! The bell rings across the rooftops.','午夜到了！鐘聲響遍全城。')):
    !checked?'':tick<target()?t('Too early. Move forward.','太早了，試試往前調。'):t('Too late. Move back.','太遲了，試試往回調。');
  const clues=[
    t('Midnight starts the new date. Watch what comes after 23:30.','午夜是新一天的開始。看看 23:30 之後是甚麼時間。'),
    t('Local time is UTC plus the signed offset. For ','當地時間等於 UTC 加上帶正負號的時差。遇到 ')+zone(offsets()[stage])+(stage===2?t(', move UTC later than midnight.','，把 UTC 調至午夜之後。'):t(', move UTC earlier than midnight.','，把 UTC 調至午夜之前。')),
    t('Ring at ','敲鐘時間為 ')+clock(24+target())+' UTC'
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Yearspark Sigil saved.','已儲存歲光符印。');}
byId('dial').oninput=e=>tune(Number(e.target.value));
byId('less').onclick=()=>tune(tick-1);
byId('more').onclick=()=>tune(tick+1);
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('yearspark');render();if(solved&&stage<2)byId('next').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('yearspark');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('midnight',variant);
  savedVariant = OrionProgress.variant('midnight');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('midnight');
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
