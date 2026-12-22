 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('bridges'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0, built=[], hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
const letters='ABCDEF';
const points=[[84,30],[236,30],[291,96],[236,162],[84,162],[29,96]];
const maps=[
  ['AB BC CD DE EF','AC AF BD CE DF BE',['AF']],
  ['AB BC AC CD DE EF','AE BF BE AD CF AF',['BF']],
  ['AB BC BE DE EF','AC DF AD CE CF BF',['AD','CF']]
];
function layout(){
  const [base,choices,example]=maps[stage];
  const turn=edge=>[...edge].map(c=>letters[(letters.indexOf(c)+variant)%6]).sort().join('');
  const options=choices.split(' ').map(turn);
  return {base:base.split(' ').map(turn),options:options.slice(variant).concat(options.slice(0,variant)),example:example.map(turn),limit:stage===2?2:1};
}
function failure(){
  const edges=layout().base.concat(built);
  for(const closed of edges){
    const seen=new Set(['A']);
    for(const island of seen){
      for(const edge of edges)if(edge!==closed&&edge.includes(island)){
        seen.add(edge[0]);seen.add(edge[1]);
      }
    }
    const lost=[...letters].filter(c=>!seen.has(c));
    if(lost.length)return {closed,lost};
  }
  return null;
}
function matches(){
  const {limit,options}=layout();
  return built.length<=limit&&new Set(built).size===built.length&&built.every(e=>options.includes(e))&&!failure();
}
function resetPanel(){
  built=[];
  hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function toggle(i){
  const {options,limit}=layout();
  if(solved||!Number.isInteger(i)||!options[i])return;
  const e=options[i];
  if(built.includes(e))built=built.filter(x=>x!==e);
  else if(built.length<limit)built.push(e);
  else return;
  checked=false;
  render();
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Firefly Causeways · Orion','螢光群橋 · Orion');
  byId('progress').textContent=t('Lagoons linked','已連通的潟湖')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  byId('stageTitle').textContent=[t('Lantern Bend','燈火灣'),t('Twin Reefs','雙礁'),t('Firefly Fork','流螢岔口')][stage];
  const {base,options,limit,example}=layout(),fault=checked?failure():null;
  byId('existing').textContent=t('Original bridges · ','原有橋樑 · ')+base.join(', ');
  byId('goal').textContent=t('Tokens used · ','已用代幣 · ')+built.length+' / '+limit;
  options.forEach((e,i)=>{
    const button=byId('route'+i),on=built.includes(e);
    button.disabled=solved||(!on&&built.length===limit);
    button.textContent=(on?'✓ ':'')+e;
    button.setAttribute('aria-pressed',String(on));
    button.setAttribute('aria-label',t('Bridge ','橋樑 ')+e.split('').join(' – '));
  });
  const lines=base.concat(built).map(e=>{
    const [[x,y],[u,v]]=[...e].map(c=>points[letters.indexOf(c)]);
    const style=e===fault?.closed?'closed':built.includes(e)?'new':'';
    return '<line class="'+style+'" x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'"/>';
  });
  byId('map').innerHTML=lines.join('')+points.map(([x,y],i)=>
    '<circle class="'+(fault?.lost.includes(letters[i])?'cut':'')+'" cx="'+x+'" cy="'+y+'" r="18"/><text x="'+x+'" y="'+(y+6)+'">'+letters[i]+'</text>').join('');
  byId('reset').disabled=solved;
  byId('feedback').textContent=solved?(complete?t('All routes passed! Fireflies reveal a golden key.','全部測試通過！螢火蟲照亮了一把金鑰匙。'):t('Every single closure passed!','逐一封橋測試全部通過！')):
    fault?t('Closed · ','封橋 · ')+fault.closed+t('. Cut off from A · ','。從 A 無法到達 · ')+fault.lost.join(', '):'';
  const clues=[
    t('Look for an island with only one way out, or two groups joined by just one bridge.','找找只有一條出路的島，或只靠一座橋相連的兩組島。'),
    t('Make a loop around each weak link so the fox can go the other way.','讓每條容易中斷的路線都處於環路中，狐狸便能繞道而行。'),
    t('Try these bridges · ','試建這些橋 · ')+example.join(', ')
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Linkspan Sigil saved.','已儲存連橋符印。');}
for(let i=0;i<6;i++)byId('route'+i).onclick=()=>toggle(i);
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('linkspan');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('route0').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('linkspan');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('bridges',variant);
  savedVariant = OrionProgress.variant('bridges');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('bridges');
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
