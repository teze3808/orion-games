 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('percent'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;



let stage=0, lit=0, hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
const size=()=>[20+10*variant,40+20*(variant%3),60+20*((variant+1)%3)][stage];
const rate=()=>[50,variant%2?75:25,[65,35,45,55,85,15][variant]][stage];
const target=()=>size()*rate()/100;
const matches=()=>lit===target();
function resetPanel(){
  lit=hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function tune(n){
  if(solved||!Number.isInteger(n)||n<0||n>size())return;
  lit=n;
  checked=false;
  render();
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Lotus Fleet · Orion','蓮燈船隊 · Orion');
  byId('progress').textContent=t('Bridges opened','已打開的橋')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  byId('stageTitle').textContent=[t('Jade Bridge','翡翠橋'),t('Pearl Bridge','珍珠橋'),t('Moon Bridge','月影橋')][stage];
  const total=size(), pct=rate();
  byId('reference').textContent=total+t(' lotus lamps',' 盞蓮花燈');
  byId('grid').innerHTML='<span><b>✿</b></span>'.repeat(lit)+'<span>○</span>'.repeat(total-lit);
  byId('reading').textContent=lit+t(' lit · ',' 盞已亮 · ')+(total-lit)+t(' dark',' 盞未亮');
  byId('goal').textContent=t('Light '+pct+'% of the fleet’s lamps','點亮船隊中 '+pct+'% 的燈');
  byId('dial').max=total;
  byId('dial').value=lit;
  byId('dial').disabled=byId('reset').disabled=solved;
  byId('more').disabled=solved||lit===total;
  byId('less').disabled=solved||lit===0;
  byId('more').setAttribute('aria-label',t('Light one more lamp','多點亮一盞燈'));
  byId('less').setAttribute('aria-label',t('Extinguish one lamp','熄滅一盞燈'));
  byId('count').textContent=lit;
  byId('feedback').textContent=solved?(complete?t('The fox sails home! A golden lotus blooms in the wake.','小狐狸到家了！船尾的水波中綻放了一朵金蓮。'):t('The bridge lifts! The fleet glides through.','橋升起了！船隊順利通過。')):
    !checked?'':lit<target()?t('Too few lights. Try lighting more.','亮燈太少了，試試多點亮幾盞。'):t('Too many lights. Dim a few.','亮燈太多了，試試熄滅幾盞。');
  const clues=[
    t('Imagine 100 lamps. You would light '+pct+' of them.','想像有 100 盞燈，你就要點亮其中 '+pct+' 盞。'),
    [t('Split the lamps into two equal groups. Light one group.','把燈平分成兩組，點亮一組。'),
     t('Make four equal groups. Light '+(pct/25)+' of them.','把燈平分成四組，點亮其中 '+(pct/25)+' 組。'),
     t('Each row has ten lamps. Find 5% by dividing the total by 20. Multiply that by '+pct/5+'.','每行有十盞燈。把總數除以 20 得出 5%，再乘以 '+pct/5+'。')][stage],
    total+' × '+pct+' ÷ 100 = '+target()+t(' lamps',' 盞燈')
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Lotus Wake Sigil saved.','已儲存蓮影符印。');}
byId('dial').oninput=e=>tune(Number(e.target.value));
byId('less').onclick=()=>tune(lit-1);
byId('more').onclick=()=>tune(lit+1);
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('lotuswake');render();if(solved&&stage<2)byId('next').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('lotuswake');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('percent',variant);
  savedVariant = OrionProgress.variant('percent');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('percent');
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
