 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('airship'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;



let stage=0, hintDepth=0, moves=[];
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
const limit=()=>stage+2;
const island=i=>'ABCDEF'[([0,2,1,4,3,5][i]+variant+stage)%6];
const forward=i=>([0,1,1,0,1,0][i]+stage+variant)%2;
function step(i,key){
  return key===forward(i)?Math.min(i+1,5):Math.max(0,i-1);
}
const position=()=>moves.reduce(step,0);
const matches=()=>position()===limit();
function resetPanel(){
  moves=[];
  hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function fly(key){
  if(solved||moves.length>=limit()||![0,1].includes(key))return;
  moves.push(key);
  checked=false;
  render();
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Sunrise Airship · Orion','晨曦飛船 · Orion');
  byId('progress').textContent=t('Chart pieces','天圖碎片')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  const current=position(),left=limit()-moves.length;
  byId('craft').style.left=(current+.5)*100/6+'%';
  byId('islands').innerHTML=Array.from({length:6},(_,i)=>
    '<b class="'+(i===current?'aboard ':'')+(i===limit()?'port':'')+'">'+island(i)+'</b>').join('');
  const keyName=k=>k?t('Moon','月亮'):t('Sun','太陽');
  const rows=[0,1,2,3,4,5].sort((a,b)=>island(a).localeCompare(island(b)));
  byId('routes').innerHTML=rows.map(i=>'<tr class="'+(i===current?'here':'')+'"><th scope="row">'+(i===current?'▶ ':'')+island(i)+'</th><td>'+island(step(i,0))+'</td><td>'+island(step(i,1))+'</td></tr>').join('');
  byId('goal').textContent=t('Dock at island '+island(limit())+' in '+limit()+' moves', '用 '+limit()+' 步飛到 '+island(limit())+' 島並停靠');
  byId('reading').textContent=t('Now at ','目前在 ')+island(current)+t(' · Moves left ',' 島 · 剩餘步數 ')+left;
  let at=0;
  byId('trail').textContent=island(0)+moves.map(k=>{
    at=step(at,k);
    return (k?' ☾→ ':' ☀→ ')+island(at);
  }).join('');
  byId('sun').disabled=byId('moon').disabled=solved||!left;
  byId('undo').disabled=byId('reset').disabled=solved||!moves.length;
  byId('feedback').textContent=solved?(complete?t('The chart glows! A golden palace rises above the clouds.','天圖亮起來了！金色宮殿在雲海上浮現。'):t('Docked! You found a chart piece.','停靠成功！你找到一塊天圖碎片。')):
    !left?(matches()?t('Ready to dock!','可以停靠了！'):t('Different island. Undo a move or return to the start.','到了另一座島。試試退一步或返回起點。')):
    checked?t('Keep flying. Check the highlighted row.','繼續飛行，看看亮起的一行。'):'';
  const clues=[
    t('After each move, read the row marked ▶ again.','每走一步，都要重新看 ▶ 標示的一行。'),
    t('Start at ','從 ')+island(0)+t(' and press ',' 島出發，按下')+keyName(forward(0))+t(' to reach ','，前往 ')+island(1)+t('.',' 島。'),
    t('From the start · ','從起點開始 · ')+Array.from({length:limit()},(_,i)=>keyName(forward(i))).join(' → ')
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Skytrail Sigil saved.','已儲存雲跡符印。');}
byId('sun').onclick=()=>fly(0);
byId('moon').onclick=()=>fly(1);
byId('undo').onclick=()=>{if(!solved){moves.pop();checked=false;render();}};
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('skytrail');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('sun').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('skytrail');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('airship',variant);
  savedVariant = OrionProgress.variant('airship');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('airship');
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
