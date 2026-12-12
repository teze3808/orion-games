 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('hamming'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,selected=[],hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){const n=[4,6,8][stage],x=(37+variant*23+stage*13)%(2**n),mask=stage===0?1<<(variant%4):stage===1?(1<<(variant%6))|(1<<((variant+2)%6))|(1<<((variant+4)%6)):variant%2?255:0;return {a:x.toString(2).padStart(n,'0'),b:(x^mask).toString(2).padStart(n,'0')};}
function answer(){const q=challenge();return [...q.a].map((_,i)=>i).filter(i=>q.a[i]!==q.b[i]);}
function resetPanel(){selected=[];hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function choose(i){if(solved||!Number.isInteger(i)||i<0||i>=challenge().a.length)return;selected=selected.includes(i)?selected.filter(n=>n!==i):[...selected,i];checked=false;render();byId('choices').querySelector('[data-bit="'+i+'"]').focus();}
function matches(){const expected=answer();return selected.length===expected.length&&new Set(selected).size===selected.length&&selected.every(i=>expected.includes(i));}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Starthread Relay · Orion','星線中繼站 · Orion');
byId('progress').textContent=t('Messages compared','已比較訊息')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Message pair ','訊息組 ')+(stage+1);
byId('choices').innerHTML=[...q.a].map((a,i)=>'<div class="column"><small>'+t('Pos. ','位置 ')+(i+1)+'</small><b>A: '+a+'</b><b>B: '+q.b[i]+'</b><button data-bit="'+i+'" aria-label="'+t('Mark position ','標記位置 ')+(i+1)+'" aria-pressed="'+selected.includes(i)+'" '+(solved?'disabled':'')+'>'+(selected.includes(i)?'✓':'○')+'</button></div>').join('');
byId('selection').textContent=t('Marked positions: ','已標記位置：')+selected.length;byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('Every marked position is correct. Hamming distance: ','每個標記位置都正確。漢明距離：')+answer().length:checked?t('Compare A and B at each position. Mark every difference and no matching positions.','逐個位置比較 A 和 B，標記所有不同之處，不要標記相同位置。'):'';
const clues=[t('Compare each vertical pair, keeping the position numbers aligned.','逐一比較上下兩個位元，保持位置編號對齊。'),t('0 with 1 differs; 0 with 0 and 1 with 1 match. Identical messages need no marks.','0 和 1 不同；0 和 0、1 和 1 都相同。完全相同的訊息不需標記。'),answer().length?t('Mark positions: ','標記位置：')+answer().map(i=>i+1).join(', '):t('These messages match everywhere. Submit with no positions marked.','這兩段訊息每個位置都相同。不標記任何位置，直接提交。')];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Starthread Sigil saved.','已儲存星線符印。');}
byId('choices').onclick=e=>{const b=e.target.closest('[data-bit]');if(b)choose(Number(b.dataset.bit));};byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('starthread');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('choices').querySelector('button').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('starthread');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('hamming',variant);
  savedVariant = OrionProgress.variant('hamming');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('hamming');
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
