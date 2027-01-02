 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('phases'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;



let stage=0, hintDepth=0, choice=-1;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
const tests=new Set();
let lastTest=-1;
byId('heat').oninput=()=>act(Number(byId('heat').value),true);
const cards=()=>[
  [[0,60],[20,60],[40,60]],
  [[0,20],[0,40],[0,60]],
  [[0,40],[20,40],[20,60]]
][stage].map(pair=>pair.map(n=>n+variant));
const temperature=i=>10+20*i+variant;
const target=()=>[(variant+1)%3,(variant+2)%3,1][stage];
const phase=(label,i)=>{
  const [m,b]=cards()[label],temp=temperature(i);
  return temp<m?0:temp>b?2:1;
};
const candidates=()=>[0,1,2].filter(k=>[...tests].every(i=>phase(k,i)===phase(target(),i)));
const matches=()=>choice===target()&&candidates().length===1;
function resetPanel(){
  tests.clear();
  lastTest=-1;
  choice=-1;
  hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function act(i,trial){
  if(solved||![0,1,2].includes(i))return;
  if(trial){tests.add(i);lastTest=i;}
  else choice=i;
  checked=false;
  render();
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Cloud Palace Laboratory · Orion','雲宮實驗室 · Orion');
  byId('progress').textContent=t('Labels restored','已復原的標籤')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  const labels='ABC', states=[t('Solid','固體'),t('Liquid','液體'),t('Gas','氣體')];
  const dial=byId('heat'),state=lastTest<0?-1:phase(target(),lastTest);
  dial.disabled=solved;
  dial.value=lastTest<0?1:lastTest;
  dial.setAttribute('aria-valuetext',temperature(Number(dial.value))+' °C');
  byId('vessel').className=['solid','liquid','gas'][state]||'sealed';
  byId('dialText').textContent=lastTest<0?t('Set a temperature','設定溫度'):temperature(lastTest)+' °C · '+states[state];
  byId('cards').innerHTML=cards().map(([m,b],i)=>'<tr><th scope="row">'+labels[i]+'</th><td>'+m+' °C</td><td>'+b+' °C</td></tr>').join('');
  byId('goal').textContent=[t('The jade vial','翡翠瓶'),t('The amber vial','琥珀瓶'),t('The violet vial','紫晶瓶')][stage];
  for(let i=0;i<3;i++){
    const test=byId('test'+i),pick=byId('pick'+i);
    test.innerHTML=temperature(i)+' °C<span>'+(tests.has(i)?states[phase(target(),i)]:t('Test','測試'))+'</span>';
    pick.setAttribute('aria-pressed',String(choice===i));
    pick.setAttribute('aria-label',t('Label ','標籤 ')+labels[i]);
    pick.disabled=test.disabled=solved;
  }
  byId('reading').textContent=[...tests].map(i=>temperature(i)+' °C · '+states[phase(target(),i)]).join(' / ');
  byId('reset').disabled=solved;
  byId('feedback').textContent=solved?(complete?t('The last label fits! A crystal with three shining faces rises from the chest.','最後一張標籤也配對成功！寶箱裏浮起一顆三面發光的晶石。'):t('Label restored! The lock clicks.','標籤復原了！鎖扣響了一聲。')):
    !checked?'':!tests.size?t('Try a temperature first.','先試一個溫度。'):choice<0?t('Choose a label.','請選擇標籤。'):
    !candidates().includes(choice)?t('That card disagrees with a test. Compare again.','這張卡與試驗結果不符，再比較一下。'):t('More than one card still fits. Test another temperature.','仍有多張卡符合結果，試試另一個溫度。');
  const clues=[
    t('Below the melting point it is solid. Between the two points it is liquid. Above the boiling point it is gas.','低於熔點是固體，熔點與沸點之間是液體，高於沸點是氣體。'),
    [t('Compare the melting points.','比較各個熔點。'),t('Compare the boiling points.','比較各個沸點。'),t('Test the lowest and highest temperatures.','試試最低和最高溫度。')][stage],
    t('Run all three tests and choose ','完成三個試驗，選擇 ')+labels[target()]
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Phase Gem Sigil saved.','已儲存三態晶符印。');}
for(let i=0;i<3;i++){
  byId('test'+i).onclick=()=>act(i,true);
  byId('pick'+i).onclick=()=>act(i,false);
}
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('phasegem');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('test0').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('phasegem');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('phases',variant);
  savedVariant = OrionProgress.variant('phases');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('phases');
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
