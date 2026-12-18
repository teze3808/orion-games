 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('colouring'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;


let stage=0, lights=[], hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
const letters='ABCDEF', symbols=['○','◆','▲','★'];
const points=[[25,15],[75,15],[90,50],[75,85],[25,85],[10,50]];
const limit=()=>stage===0?2:3;
const turn=i=>(i+variant)%6;
function links(){
  const pairs=[[0,1],[1,2],[2,3],[3,4],[4,5]];
  if(stage>0) pairs.push([5,0],[0,2]);
  if(stage===2) pairs.push([0,3],[0,4]);
  return pairs.map(pair=>pair.map(turn));
}
function example(){
  const result=[];
  const plan=stage===0?[1,2,1,2,1,2]:[1,2,3,2,3,2];
  plan.forEach((n,i)=>result[turn(i)]=n);
  return result;
}
function matches(){
  return lights.length===6 && Array.from(lights).every(n=>Number.isInteger(n)&&n>=1&&n<=limit())
    && links().every(([a,b])=>lights[a]!==lights[b]);
}
function resetPanel(){
  lights=Array(6).fill(0);
  hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function cycle(i){
  if(solved||!Number.isInteger(i)||i<0||i>5)return;
  lights[i]=(lights[i]+1)%(limit()+1);
  checked=false;
  render();
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Glasswing Bazaar · Orion','琉璃蝶市集 · Orion');
  byId('progress').textContent=t('Streets lit','已點亮的街道')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  byId('stageTitle').textContent=[t('Canal Walk','運河小徑'),t('Triangle Square','三角廣場'),t('Butterfly Court','蝴蝶庭院')][stage];
  const names=[t('Off','熄滅'),t('Ruby','紅寶石'),t('Turquoise','湖水藍'),t('Amber','琥珀')];
  byId('key').textContent=names.slice(0,limit()+1).map((n,i)=>symbols[i]+' '+n).join('  ·  ');
  lights.forEach((n,i)=>{
    const button=byId('lamp'+i);
    button.textContent=letters[i]+' '+symbols[n];
    button.className='tone'+n;
    button.disabled=solved;
    button.setAttribute('aria-label',t('Lantern ','燈籠 ')+letters[i]+' · '+names[n]);
  });
  const clashes=[];
  const pairName=([a,b])=>letters[a]+'–'+letters[b];
  byId('cords').innerHTML=links().map(([a,b])=>{
    const conflict=lights[a]&&lights[a]===lights[b];
    if(conflict)clashes.push(pairName([a,b]));
    return '<line x1="'+points[a][0]+'%" y1="'+points[a][1]+'%" x2="'+points[b][0]+'%" y2="'+points[b][1]+'%" class="'+(conflict?'clash':'')+'"/>';
  }).join('');
  byId('pairs').textContent=links().map(pairName).join('  ·  ');
  byId('scan').textContent=clashes.length?t('Matching ends · ','兩端同色 · ')+clashes.join(', '):
    lights.includes(0)?t('Still dark · ','尚未點亮 · ')+[...letters].filter((_,i)=>!lights[i]).join(', '):t('Every cord has different ends!','每條繩兩端的顏色都不同！');
  byId('reset').disabled=solved;
  byId('feedback').textContent=solved?(complete?t('The butterfly spreads its wings. The chest opens!','蝴蝶展翅，寶箱打開了！'):t('A wing on the clasp glows!','蝶扣的一邊翅膀亮起來了！')):
    checked?(clashes.length?t('Change one end of a dashed cord.','試試改變虛線其中一端的顏色。'):t('Light the remaining lanterns.','請點亮餘下的燈籠。')):'';
  const start=letters[turn(0)];
  const clues=[
    t('Only lanterns joined directly by a cord must differ.','只有一條繩直接相連的兩盞燈才必須用不同顏色。'),
    stage===0?t('Alternate two colours starting at ','從這盞燈開始，交替使用兩種顏色：')+start:
      t('Use all three colours on this triangle · ','這個三角形要用齊三種顏色 · ')+[0,1,2].map(i=>letters[turn(i)]).join('–'),
    t('One solution · ','其中一個解法 · ')+example().map((n,i)=>letters[i]+symbols[n]).join(' ')
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Glasswing Sigil saved.','已儲存蝶光符印。');}


points.forEach(([x,y],i)=>{
  const button=byId('lamp'+i);
  button.style.left=x+'%';
  button.style.top=y+'%';
  button.onclick=()=>cycle(i);
});
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('glasswing');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('lamp0').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('glasswing');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('colouring',variant);
  savedVariant = OrionProgress.variant('colouring');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('colouring');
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
