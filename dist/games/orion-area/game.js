 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('area'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,width=1,height=1,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){const w=2+variant,h=3+stage;return {w,h,area:w*h,perimeter:2*(w+h)};}
function resetPanel(){width=height=1;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function resize(axis,n){if(solved||!['width','height'].includes(axis)||!Number.isInteger(n)||n<1||n>9)return;if(axis==='width')width=n;else height=n;checked=false;render();}
function matches(){const q=challenge();return width*height===q.area&&2*(width+height)===q.perimeter;}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Mosaic Courtyard · Orion','拼磚庭院 · Orion');
byId('progress').textContent=t('Courtyards restored','已修復庭院')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Courtyard ','庭院 ')+(stage+1);
byId('target').textContent=t('Required: ','需要：')+q.area+t(' square units of tiles and ',' 平方單位的磚面，以及 ')+q.perimeter+t(' units of border.',' 單位長的邊界。');
byId('grid').innerHTML=Array(width*height).fill('<i></i>').join('');byId('grid').style.gridTemplateColumns='repeat('+width+',18px)';byId('grid').setAttribute('aria-label',width+' × '+height+t(' unit-square tiles',' 個單位方磚'));
for(const axis of ['width','height']){byId(axis).value=axis==='width'?width:height;byId(axis).disabled=solved;byId(axis+'Value').textContent=(axis==='width'?width:height)+t(' units',' 單位');}
byId('measure').textContent=t('Your area: ','你的面積：')+(width*height)+t(' square units · Border: ',' 平方單位 · 周界：')+(2*(width+height))+t(' units',' 單位');byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('Both the tiles and the border fit. The mosaic seal shines!','磚面與邊界都符合要求。拼磚封印亮起來了！'):checked?(width*height!==q.area?t('The tile area does not match yet. Try different side lengths.','磚面面積還未符合，試試不同的邊長。'):t('The area matches, but the border length differs. Try a different rectangle.','面積符合，但周界不同。試試另一個長方形。')):'';
const clues=[t('Count the square tiles inside, then the unit lengths around all four sides.','數數內部方磚，再數四邊的單位長度。'),t('Area is width × height. Perimeter is width + height + width + height. Both must match.','面積是寬 × 高。周界是寬 + 高 + 寬 + 高。兩者都要符合。'),t('Try side lengths ','試試邊長 ')+q.w+t(' and ',' 和 ')+q.h+t(' units. Swapping them also works.',' 單位。對調也可以。')];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Tilebound Sigil saved.','已儲存磚界符印。');}
for(const axis of ['width','height'])byId(axis).oninput=e=>resize(axis,Number(e.target.value));byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('tilebound');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('width').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('tilebound');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('area',variant);
  savedVariant = OrionProgress.variant('area');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('area');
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
