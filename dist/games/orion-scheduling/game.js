 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('scheduling'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,startTime=0,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){const v=variant;return stage===0?{duration:2,busy:[[0,1+v],[10,12]]}:stage===1?{duration:3,busy:[[0,1+v%3],[5+v%2,8+v%2],[11,12]]}:{duration:2,busy:[[0,1+v%2],[3+v%2,5+v%2],[7+v%2,10],[11,12]]};}
function resetPanel(){startTime=0;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function setStart(n){if(solved||!Number.isInteger(n)||n<0||n>11)return;startTime=n;checked=false;render();}
function fits(start,q=challenge()){return start>=0&&start+q.duration<=12&&q.busy.every(([a,b])=>start+q.duration<=a||start>=b);}
function matches(){return fits(startTime);}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Starlight Booking Desk · Orion','星光預約臺 · Orion');
byId('progress').textContent=t('Bookings restored','已修復預約')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Night ','夜晚 ')+(stage+1);
byId('target').textContent=t('Observation length: ','觀測長度：')+q.duration+t(' time units · Window: 0–12',' 個時間單位 · 開放時段：0–12');
byId('bookings').textContent=t('Existing bookings: ','現有預約：')+q.busy.map(([a,b])=>a+'–'+b).join(' · ');
byId('timeline').innerHTML=['fixed','proposal'].map(kind=>'<div class="row">'+Array.from({length:12},(_,i)=>{const busy=q.busy.some(([a,b])=>i>=a&&i<b),active=i>=startTime&&i<startTime+q.duration;return '<span class="'+(kind==='fixed'?(busy?'busy':''):(active?(busy?'conflict':'new') :''))+'">'+(kind==='fixed'?(busy?'■':'·'):(active?(busy?'×':'◆'):'·'))+'</span>';}).join('')+'</div>').join('');
byId('startTime').value=startTime;byId('startTime').disabled=solved;byId('startValue').textContent=startTime;
byId('measure').textContent=t('Your observation: ','你的觀測：')+startTime+'–'+(startTime+q.duration);byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('No overlap, and the whole observation fits. The booking seal shines!','沒有重疊，整段觀測也在開放時段內。預約封印亮起來了！'):checked?(startTime+q.duration>12?t('Your observation ends after closing time. Move it earlier.','觀測在關閉後才結束，請提早開始。'):t('This observation overlaps an existing booking. Try another start time.','這段觀測與現有預約重疊，試試其他開始時間。')):'';
const example=Array.from({length:12},(_,i)=>i).find(i=>fits(i,q));
const clues=[t('The whole observation must fit in a free gap. Count the spaces between time marks.','整段觀測必須放進空檔。數一數時間刻度之間的空格。'),t('Ending exactly when another booking starts is allowed. Starting exactly when it ends is also allowed.','可以剛好在另一項預約開始時結束，也可以剛好在它結束時開始。'),t('One possible start is ','其中一個可行開始時間是 ')+example+t('. Other fitting gaps are accepted too.','。其他合適空檔也會獲接納。')];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Star Appointment Sigil saved.','已儲存星約符印。');}
byId('startTime').oninput=e=>setStart(Number(e.target.value));byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('starappointment');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('startTime').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('starappointment');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('scheduling',variant);
  savedVariant = OrionProgress.variant('scheduling');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('scheduling');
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
