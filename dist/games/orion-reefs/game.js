 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('reefs'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;

let stage=0, chosen=[], hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
const letters='ABCD', tones=['#ffc17d','#74ede2','#f59abe','#a8adff'];
const samples=[
  [[6,6,0,0],[1,3,2,6],[0,4,4,4],[8,1,1,2]],
  [[4,0,4,4],[2,8,2,0],[3,3,4,2],[3,3,3,3]],
  [[0,6,6,0],[4,3,3,2],[3,3,3,3],[4,4,0,4]]
];
function rows(){
  const data=samples[stage];
  return data.map((_,i)=>{
    const row=data[(i+variant+stage)%4];
    return row.map((_,j)=>row[(j+Math.floor(variant/2)+i)%4]);
  });
}
const richness=row=>row.filter(n=>n>0).length;
const even=row=>new Set(row.filter(n=>n>0)).size===1;
function targets(){
  const data=rows(),max=Math.max(...data.map(richness));
  return data.map((_,i)=>i).filter(i=>
    (stage===1||richness(data[i])===max)&&(stage===0||even(data[i])));
}
function matches(){
  const wanted=targets();
  return wanted.length===chosen.length&&wanted.every(i=>chosen.includes(i));
}
function resetPanel(){
  chosen=[];
  hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function toggle(i){
  if(solved||!Number.isInteger(i)||i<0||i>=4)return;
  chosen=chosen.includes(i)?chosen.filter(x=>x!==i):chosen.concat(i).sort();
  checked=false;
  render();
}
const names=ids=>ids.map(i=>letters[i]).join(', ');
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Coral Census · Orion','珊瑚礁大調查 · Orion');
  byId('progress').textContent=t('Pearl seals opened','已解開的珍珠封印')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  byId('stageTitle').textContent=[t('Sunlit shallows','陽光淺灘'),t('Turtle arch','海龜拱門'),t('Pearl grotto','珍珠洞窟')][stage];
  const fish=[t('Stripe','條紋魚'),t('Spot','斑點魚'),t('Gold','金鰭魚'),t('Star','星紋魚')];
  byId('legend').innerHTML=[t('Reef','礁區'),...fish].map(x=>'<b>'+x+'</b>').join('');
  rows().forEach((row,i)=>{
    const button=byId('reef'+i),on=chosen.includes(i);
    button.disabled=solved;
    button.innerHTML='<b>'+(on?'✓ ':'')+letters[i]+'</b>'+row.map((n,j)=>
      '<span>'+n+'<i style="--tone:'+tones[j]+';width:'+n*100/12+'%"></i></span>').join('');
    button.setAttribute('aria-pressed',String(on));
    button.setAttribute('aria-label',t('Reef ','礁區 ')+letters[i]+' · '+row.map((n,j)=>fish[j]+' '+n).join(', '));
  });
  byId('goal').textContent=t('Select all matches','選出所有符合條件的礁區');
  byId('ask').textContent=[
    t('Which surveys recorded the most different species?','哪些紀錄的魚種數目最多？'),
    t('Where did every species seen have the same count?','哪些紀錄中，觀察到的每種魚數量都相同？'),
    t('Find the most species AND equal counts for all species seen.','找出魚種數目最多，而且觀察到的各種魚數量都相同的紀錄。')
  ][stage];
  byId('picked').textContent=t('Selected · ','已選 · ')+(names(chosen)||'—');
  byId('reset').disabled=solved;
  const wanted=targets(),wrong=chosen.find(i=>!wanted.includes(i));
  byId('feedback').textContent=solved?(complete?t('The turtle turns the key. A coral crown shines inside!','海龜轉動鑰匙，箱裏的珊瑚皇冠閃閃發光！'):t('A pearl seal opens!','一道珍珠封印解開了！')):
    !checked?'':!chosen.length?t('Pick a reef to begin.','先選一個礁區。'):
    wrong===undefined?t('Keep these. Another survey fits too.','保留已選的紀錄，還有其他紀錄符合條件。'):
    t('Look again at reef ','再看看礁區 ')+letters[wrong]+t('. Species seen · ','。觀察到的魚種數目 · ')+richness(rows()[wrong]);
  const clues=[
    t('Ignore zeros. They mean no fish of that species were seen.','略過零，因為調查時沒有看到這種魚。'),
    stage===0?t('Count filled columns in each row. Include ties.','數數每行有多少欄大於零。並列第一的都要選。'):
    stage===1?t('Compare the positive numbers within each row.','逐行比較大於零的數字，看看是否全部相同。'):
    t('Look for four identical positive numbers.','找出四個相同而且大於零的數字。'),
    t('Choose · ','選擇 · ')+names(wanted)
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Coralheart Sigil saved.','已儲存珊瑚心符印。');}
for(let i=0;i<4;i++)byId('reef'+i).onclick=()=>toggle(i);
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('coralheart');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('reef0').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('coralheart');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('reefs',variant);
  savedVariant = OrionProgress.variant('reefs');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('reefs');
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
