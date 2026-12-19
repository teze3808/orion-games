 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('seismic'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;



let stage=0, order=[], hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
const letter=i=>'ABCDE'[i];
function records(){
  const gaps=[[2,6,10],[3,5,7,9],[4,5,6,7,8]][stage];
  const ranks=[[1,2,0],[3,0,2,1],[2,4,1,3,0]][stage];
  return ranks.map((_,i)=>{
    // Rotate three starting points in each direction for six different routes.
    const direction=variant<3?1:-1;
    const j=(ranks.length+direction*i+variant%3)%ranks.length;
    const gap=gaps[ranks[j]];
    const p=2+(variant+5*j+stage)%11;
    return {p,s:p+gap,gap};
  });
}
function matches(){
  const rows=records();
  return order.length===rows.length && Array.from(order).every((i,k)=>
    Number.isInteger(i)&&rows[i]&&(!k||rows[order[k-1]].gap<rows[i].gap));
}
function resetPanel(){
  order=[];
  hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function choose(i){
  if(solved||!Number.isInteger(i)||!records()[i])return;
  order=order.includes(i)?order.filter(n=>n!==i):order.concat(i);
  checked=false;
  render();
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Tremor Vault · Orion','震波寶庫 · Orion');
  byId('progress').textContent=t('Locks opened','已開啟的鎖')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  byId('stageTitle').textContent=[t('Quartz Hall','石英大廳'),t('Jade Bridge','翡翠橋'),t('Amethyst Lake','紫晶湖')][stage];
  const rows=records(),unit=t(' s',' 秒');
  for(let i=0;i<5;i++){
    const button=byId('station'+i);
    button.hidden=!rows[i];
    if(!rows[i])continue;
    const {p,s,gap}=rows[i];
    button.disabled=solved;
    button.setAttribute('aria-pressed',String(order.includes(i)));
    const times='P '+p+unit+' · S '+s+unit;
    button.setAttribute('aria-label',t('Station ','測站 ')+letter(i)+' · '+times);
    button.innerHTML='<b>'+letter(i)+'</b><span>'+times+'</span><i aria-hidden="true"><em style="left:'+p*4+'%;width:'+gap*4+'%"></em></i>';
  }
  byId('order').textContent=rows.map((_,k)=>letter(order[k])||'＿').join(' → ');
  byId('reset').disabled=solved;
  const wrong=order.findIndex((i,k)=>k&&rows[order[k-1]].gap>rows[i].gap);
  byId('feedback').textContent=solved?(complete?t('The vault opens! A silver map glows inside.','寶庫開啟了！銀色地圖在裏面發光。'):t('The crystal lock clicks open!','咔嚓！水晶鎖打開了！')):
    !checked?'':order.length<rows.length?t('Pick every station first.','請先選齊所有測站。'):
    t('Compare the wave gaps again · ','再比較這兩站的時間差 · ')+letter(order[wrong-1])+' / '+letter(order[wrong]);
  const clues=[
    t('Watch how long S takes to arrive after P. Compare the bright strips.','看看 P 波到達後要等多久才有 S 波。比較亮線的長度。'),
    t('Shorter gaps mean closer stations. At A, subtract · ','時間差越短，測站越近。測站 A 的時間差是 ')+rows[0].s+' − '+rows[0].p+' = '+rows[0].gap+unit,
    t('Try this order · ','試試這個次序 · ')+rows.map((_,i)=>i).sort((a,b)=>rows[a].gap-rows[b].gap).map(letter).join(' → ')
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Earthbeat Sigil saved.','已儲存地脈符印。');}



for(let i=0;i<5;i++)byId('station'+i).onclick=()=>choose(i);
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('earthbeat');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('station0').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('earthbeat');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('seismic',variant);
  savedVariant = OrionProgress.variant('seismic');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('seismic');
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
