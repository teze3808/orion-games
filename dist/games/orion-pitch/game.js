 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('pitch'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;


let stage=0, hz=150, hintDepth=0;
let solved=false, cluesOpen=false, saveFailed=false, checked=false;
let audio, unavailable=false, busy=false;
const reference=()=>[250+50*variant,200+50*((variant+2)%6),400+100*((variant+4)%6)][stage];
const target=()=>reference()*[1,2,0.5][stage];
const matches=()=>hz===target();
function resetPanel(){
  hz=150;
  hintDepth=0;
  solved=cluesOpen=checked=saveFailed=false;
  render();
}
function tune(n){
  if(solved||!Number.isInteger(n)||n<150||n>900||n%50)return;
  hz=n;
  checked=false;
  render();
}
function trace(f){
  const path=[];
  for(let x=0;x<=720;x++){
    const y=27-21*Math.sin(2*Math.PI*(f/50)*x/720);
    path.push((x?'L':'M')+x/2+' '+y.toFixed(2));
  }
  return '<path d="'+path.join('')+'"/>';
}
async function listen(){
  if(busy)return;
  busy=true;
  const notes=[reference(),hz];
  try{
    audio??=new (window.AudioContext||window.webkitAudioContext)();
    await audio.resume();
    const start=audio.currentTime+0.03;
    notes.forEach((f,i)=>{
      const oscillator=audio.createOscillator(),gain=audio.createGain(),time=start+i*0.72;
      oscillator.frequency.value=f;
      gain.gain.setValueAtTime(0,time);
      gain.gain.linearRampToValueAtTime(0.055,time+0.025);
      gain.gain.linearRampToValueAtTime(0,time+0.55);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start(time);
      oscillator.stop(time+0.56);
    });
    unavailable=false;
    setTimeout(()=>{busy=false;},1350);
  }catch{
    unavailable=true;
    busy=false;
  }
  render();
}
function render(){
  const complete=solved&&stage===2;
  window.OrionDiscovery?.update(complete);
  document.title=t('The Snowbell Tower · Orion','雪鈴鐘樓 · Orion');
  byId('progress').textContent=t('Locks opened','已開啟的鎖')+' · '+(stage+Number(solved))+' / 3';
  byId('progress').parentElement.classList.toggle('complete',complete);
  const describe=f=>f+t(' Hz · ',' 赫茲 · ')+f/50+t(' cycles',' 個週期');
  byId('reference').textContent=describe(reference());
  byId('reading').textContent=describe(hz);
  byId('guide').innerHTML=trace(reference());
  byId('wave').innerHTML=trace(hz);
  byId('sound').textContent=unavailable?t('Sound unavailable. Compare the cycle counts.','無法播放聲音。請比較週期數目。'):'';
  byId('goal').textContent=[t('Match the pitch','調成相同音高'),t('One octave higher','升高一個八度'),t('One octave lower','降低一個八度')][stage];
  byId('ask').textContent=[
    t('Slide until the two waves fit exactly the same number of cycles.','拖動滑桿，讓兩幅圖的週期數目相同。'),
    t('Fit twice as many cycles as the tower note into the same time.','在相同時間內，讓週期數目變成鐘樓的兩倍。'),
    t('Fit half as many cycles as the tower note into the same time.','在相同時間內，讓週期數目變成鐘樓的一半。')
  ][stage];
  byId('dial').value=hz;
  byId('dial').disabled=byId('reset').disabled=solved;
  byId('hz').textContent=hz;
  byId('feedback').textContent=solved?(complete?t('The bell rings across the snow! The sapphire chest opens.','鐘聲響遍雪地！藍寶石寶箱打開了。'):t('A snowflake lock clicks open!','一道雪花鎖打開了！')):
    !checked?'':hz<target()?t('Too low. Try more cycles.','音太低了。試試增加週期數目。'):t('Too high. Try fewer cycles.','音太高了。試試減少週期數目。');
  const clues=[
    t('Watch the peaks move closer as the pitch rises.','音調升高時，留意波峰如何靠近。'),
    t('Aim for this many cycles · ','目標週期數目 · ')+target()/50,
    t('Set the dial to ','把刻度調到 ')+target()+t(' Hz',' 赫茲')
  ];
  byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Frostnote Sigil saved.','已儲存雪音符印。');}
byId('dial').oninput=e=>tune(Number(e.target.value));
byId('listen').onclick=listen;
byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('frostnote');render();if(solved&&stage<2)byId('next').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('frostnote');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('pitch',variant);
  savedVariant = OrionProgress.variant('pitch');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('pitch');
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
