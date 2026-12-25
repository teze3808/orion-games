 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('sleigh'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;

let stage=0, chosen=[], hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;

const letters='ABCDEF';
const lists=[
  [[5,8],[3,6],[2,4],[4,6]],
  [[6,10],[4,8],[3,6],[2,3],[5,8]],
  [[8,14],[6,12],[5,9],[4,8],[3,7],[2,4]]
];
function parcels(){
  const list=lists[stage];
  const offset=variant%list.length;
  return list.slice(offset).concat(list.slice(0,offset));
}
const capacity=()=>[5,9,12][stage]+[0,1,2,0,1,2][variant];
function totals(ids){
  const data=parcels();
  return ids.reduce(([kg,stars],i)=>[kg+data[i][0],stars+data[i][1]],[0,0]);
}
// Explore both choices for every parcel, keeping one example for the last hint.
function best(){
  const data=parcels();
  let result={stars:0,ids:[]};
  function visit(i,room,stars,ids){
    if(stars>result.stars)result={stars,ids};
    if(i===data.length)return;
    visit(i+1,room,stars,ids);
    const [kg,value]=data[i];
    if(kg<=room)visit(i+1,room-kg,stars+value,ids.concat(i));
  }
  visit(0,capacity(),0,[]);
  return result;
}
function matches(){
  if(new Set(chosen).size!==chosen.length||chosen.some(i=>!Number.isInteger(i)||!parcels()[i]))return false;
  const [kg,stars]=totals(chosen);
  return kg<=capacity()&&stars===best().stars;
}
function resetPanel(){
  chosen=[];
  hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function toggle(i){
  if(solved||!Number.isInteger(i)||!parcels()[i])return;
  chosen=chosen.includes(i)?chosen.filter(x=>x!==i):chosen.concat(i).sort();
  checked=false;
  render();
}
const names=ids=>ids.map(i=>letters[i]).join(', ');
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Starlight Sleigh · Orion','星光雪橇 · Orion');
  byId('progress').textContent=t('Courtyards lit','已點亮的庭院')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  byId('stageTitle').textContent=[t('Holly Court','冬青庭院'),t('Gingerbread Square','薑餅廣場'),t('Star Plaza','星光廣場')][stage];
  const data=parcels(),[kg,stars]=totals(chosen),limit=capacity(),optimal=best();
  const unit=t(' kg',' 公斤'),points=t(' stars',' 顆星');
  for(let i=0;i<6;i++){
    const button=byId('gift'+i),on=chosen.includes(i);
    button.hidden=!data[i];
    if(button.hidden)continue;
    const [mass,value]=data[i];
    button.disabled=solved;
    button.innerHTML='<b>'+(on?'✓ ':'')+letters[i]+'</b>'+mass+unit+' · ★ '+value;
    button.setAttribute('aria-pressed',String(on));
    button.setAttribute('aria-label',t('Parcel ','禮物 ')+letters[i]+' · '+mass+unit+' · '+value+points);
  }
  byId('goal').textContent=t('Load limit · ','限重 · ')+limit+unit;
  byId('picked').textContent=(names(chosen)||'—')+' · '+kg+unit+' · '+(kg>limit?t('Over by ','超重 ')+ (kg-limit)+unit:t('Room left · ','尚可載 ')+(limit-kg)+unit);
  byId('fill').style.width=Math.min(100,100*kg/limit)+'%';
  byId('fill').style.background=kg>limit?'#ff968d':'#6ae5c6';
  byId('score').textContent='★ '+stars+points;
  byId('reset').disabled=solved;
  byId('feedback').textContent=solved?(complete?t('The treetop star shines! A tiny golden parcel opens.','樹頂的星星亮了！金色小禮盒打開了。'):t('Best load! The courtyard glows.','最佳組合！庭院亮起來了。')):
    !checked?'':!chosen.length?t('Pick a parcel first.','請先選一件禮物。'):
    kg>limit?t('Too heavy. Unload a parcel.','太重了，請卸下一件禮物。'):
    t('This fits. Another load earns more stars.','沒有超重。還有其他組合可以獲得更多星星。');
  const clues=[
    t('Try trading one heavy parcel for two lighter ones.','試試用兩件較輕的禮物換掉一件較重的。'),
    t('Aim for ','目標是 ')+optimal.stars+points,
    t('One best load · ','其中一個最佳組合 · ')+names(optimal.ids)
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Starparcel Sigil saved.','已儲存星禮符印。');}
for(let i=0;i<6;i++)byId('gift'+i).onclick=()=>toggle(i);
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('starparcel');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('gift0').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('starparcel');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('sleigh',variant);
  savedVariant = OrionProgress.variant('sleigh');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('sleigh');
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
