 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('salts'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;





let stage=0, counts=[], hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
const ions={
 Na:[1,'sodium','鈉'],K:[1,'potassium','鉀'],Li:[1,'lithium','鋰'],
 Mg:[2,'magnesium','鎂'],Ca:[2,'calcium','鈣'],Al:[3,'aluminium','鋁'],
 Cl:[-1,'chloride','氯'],F:[-1,'fluoride','氟'],O:[-2,'oxide','氧'],S:[-2,'sulfide','硫'],N:[-3,'nitride','氮']
};
const pairs=[
 ['Na Cl','K F','Mg O','Ca S','Li F','Na F'],
 ['Mg Cl','Na O','Ca F','Li O','Al F','K S'],
 ['Al O','Mg N','Al S','Ca N','Al O','Mg N']
];
const pair=()=>pairs[stage][variant].split(' ');
const charges=()=>pair().map(k=>ions[k][0]);
const net=()=>charges().reduce((sum,q,i)=>sum+counts[i]*q,0);
const signed=q=>q>0?'+'+q:String(q).replace('-','−');
function simplest(){
  const [a,b]=charges();
  let n=1;
  while(n*a%(-b)!==0)n++;
  return [n,n*a/(-b)];
}
function matches(){
  return counts.length===2&&simplest().every((n,i)=>counts[i]===n);
}
function resetPanel(){
  counts=[0,0];
  hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function adjust(i,delta){
  if(solved||![0,1].includes(i)||![1,-1].includes(delta))return;
  const next=counts[i]+delta;
  if(next<0||next>6)return;
  counts[i]=next;
  checked=false;
  render();
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Saltglass Shrine · Orion','鹽晶神殿 · Orion');
  byId('progress').textContent=t('Locks opened','已開啟的鎖')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  byId('stageTitle').textContent=[t('Sun lock','太陽鎖'),t('Moon lock','月亮鎖'),t('Eclipse lock','日蝕鎖')][stage];
  const [a,b]=charges(),[x,y]=counts,[p,m]=pair(),[u,v]=simplest();
  const formula=p+['','','₂','₃'][u]+m+['','','₂','₃'][v];
  pair().forEach((key,i)=>{
    const [q,en,zh]=ions[key],name=t(en+' ion',zh+'離子');
    byId('ion'+i).textContent=key+' ('+signed(q)+')';
    byId('qty'+i).textContent=counts[i];
    byId('tiles'+i).innerHTML=('<span>'+signed(q)+'</span>').repeat(counts[i]);
    for(const op of ['minus','plus']){
      const add=op==='plus',button=byId(op+i);
      button.disabled=solved||counts[i]===(add?6:0);
      button.setAttribute('aria-label',(add?t('Add one ','加入一個'):t('Remove one ','移除一個'))+name+' · '+signed(q));
    }
  });
  byId('goal').textContent=p+' / '+m+t(' · Net charge',' · 淨電荷');
  byId('count').textContent=x+' × (+'+a+') + '+y+' × ('+signed(b)+') = '+signed(net());
  byId('reset').disabled=solved;
  byId('feedback').textContent=solved?formula+' · '+(complete?t('The chest opens! The compass points east.','寶箱打開了！羅盤指向東方。'):t('The lock opens!','鎖打開了！')):
    !checked?'':!x||!y?t('Add at least one of each tile.','每種牌至少要有一張。'):
    net()>0?t('Too much positive charge. Change the tile counts.','正電荷太多了，調整一下牌的數量。'):
    net()<0?t('Too much negative charge. Change the tile counts.','負電荷太多了，調整一下牌的數量。'):
    t('Balanced! Can you divide both counts by the same number to use fewer tiles?','電荷平衡了！試試把兩個數量同時除以相同的數，減少用牌。');
  const clues=[
    t('Watch the total as you add one of each tile. If it is already zero, try the lock!','兩種牌各加一張，看看總電荷。如果已經是零，就試試開鎖吧！'),
    t('Aim for these charge totals · ','試試湊出這兩個電荷總數 · ')+signed(a*u)+' / '+signed(b*v),
    t('Use these counts · ','試用這些數量 · ')+u+' × '+p+' + '+v+' × '+m
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Sun and Moon Sigil saved.','已儲存日月符印。');}
for(let i=0;i<2;i++){
  byId('minus'+i).onclick=()=>adjust(i,-1);
  byId('plus'+i).onclick=()=>adjust(i,1);
}
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('sunmoon');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('plus0').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('sunmoon');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('salts',variant);
  savedVariant = OrionProgress.variant('salts');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('salts');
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
