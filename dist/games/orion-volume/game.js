 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('volume'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;




let stage=0, dims=[], hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
const plans=[
  [[3,2,2],[4,3,2],[5,2,4]],
  [[2,2,2],[3,3,3],[5,3,4]],
  [[4,2,2],[5,2,3],[4,4,3]],
  [[3,3,2],[4,2,4],[5,5,2]],
  [[2,3,4],[5,3,3],[4,4,4]],
  [[5,2,2],[3,4,3],[5,5,3]]
];
const plan=()=>plans[variant][stage];
const volume=([l,w,h])=>l*w*h;
const fixed=i=>i<2-stage;
function matches(){
  return dims.length===3&&Array.from(dims).every((n,i)=>Number.isInteger(n)&&n>=1&&n<=5&&(!fixed(i)||n===plan()[i]))&&volume(dims)===volume(plan());
}
function resetPanel(){
  dims=plan().map((n,i)=>fixed(i)?n:1);
  hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function resize(i,n){
  if(solved||fixed(i)||!Number.isInteger(i)||i>2||!Number.isInteger(n)||n<1||n>5)return;
  dims[i]=n;
  checked=false;
  render();
}
// Orthographic projection. Draw only the three visible surfaces, one tile per face.
function draw([l,w,h]){
  const box=byId('box');
  const span=(l+w)*18, rise=(l+w)*9+h*20;
  const width=Math.max(span+20,220),height=Math.max(rise+16,160);
  box.setAttribute('viewBox',[-w*18-(width-span)/2,-h*20-(height-rise)/2,width,height].join(' '));
  let faces='';
  function face(x,y,z,path,fill){
    faces+='<path fill="'+fill+'" d="M'+(x-y)*18+' '+((x+y)*9-z*20)+path+'z"/>';
  }
  for(let x=0;x<l;x++)for(let y=0;y<w;y++)face(x,y,h,'l18 9 -18 9 -18 -9','#b7ffda');
  for(let z=0;z<h;z++){
    for(let x=0;x<l;x++)face(x,w,z,'l18 9 0 -20 -18 -9',z%2?'#4edbb0':'#36b899');
    for(let y=0;y<w;y++)face(l,y,z,'l-18 9 0 -20 18 -9',z%2?'#219986':'#187b73');
  }
  box.innerHTML=faces;
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Jade Skyship · Orion','翡翠飛船 · Orion');
  byId('progress').textContent=t('Boxes sealed','已封箱')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  byId('stageTitle').textContent=[t('Cloud Pier','雲端碼頭'),t('Crane Peak','仙鶴峰'),t('Jade Island','翡翠島')][stage];
  dims.forEach((n,i)=>{
    const slider=byId('dim'+i);
    slider.disabled=solved||fixed(i);
    slider.value=n;
    byId('val'+i).textContent=n+(fixed(i)?t(' · fixed',' · 固定'):'');
  });
  draw(dims);
  const target=volume(plan()),total=volume(dims),[l,w,h]=plan();
  byId('goal').textContent=t('Target · ','目標 · ')+target+t(' cubes',' 個方塊');
  byId('count').textContent=dims[0]*dims[1]+t(' per layer × ',' 個方塊一層 × ')+dims[2]+t(dims[2]===1?' layer = ':' layers = ',' 層 = ')+total+t(total===1?' cube':' cubes',' 個方塊');
  byId('reset').disabled=solved;
  byId('feedback').textContent=solved?(complete?t('Three beacons shine! The cloud route appears.','三座燈塔亮起，雲海航線出現了！'):t('A beacon glows across the clouds!','雲海彼岸的燈塔亮起來了！')):
    !checked?'':stage===0?(total<target?t('Try more layers.','試試增加層數。'):t('Try fewer layers.','試試減少層數。')):total<target?t('Too small. Try a larger base or more layers.','箱子太小了。試試增加層數或擴大底面。'):t('Too much space. Try fewer cubes per layer or fewer layers.','空位太多了。試試減少層數或縮小底面。');
  const clues=[
    t('Count a whole layer, including cubes hidden at the back.','數一整層，別漏掉後面看不見的方塊。'),
    t('Try a base of ','試用這個底面大小：')+l+' × '+w+t('. How many layers fit the target?','。要疊多少層才達到目標？'),
    t('One box · ','其中一個解法 · ')+l+' × '+w+' × '+h+' = '+target
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Jadeflight Sigil saved.','已儲存翠羽符印。');}
for(let i=0;i<3;i++)byId('dim'+i).oninput=e=>resize(i,Number(e.target.value));
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('jadeflight');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('dim2').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('jadeflight');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('volume',variant);
  savedVariant = OrionProgress.variant('volume');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('volume');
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
