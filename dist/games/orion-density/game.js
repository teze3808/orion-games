 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('density'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,selected=null,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){const density=2+variant,v=2+stage,reference={p:density*v,n:v};let options=[{p:reference.p*2,n:v*2},{p:reference.p,n:v+1},{p:reference.p+density,n:v}];const shift=(variant+stage)%3;options=options.slice(shift).concat(options.slice(0,shift));return {reference,options};}
function resetPanel(){selected=null;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function choose(i){if(solved||!Number.isInteger(i)||i<0||i>=challenge().options.length)return;selected=selected===i?null:i;checked=false;render();byId('samples').querySelector('[data-sample="'+i+'"]').focus();}
function matches(){const q=challenge(),s=q.options[selected];return !!s&&s.p*q.reference.n===q.reference.p*s.n;}
function inventory(a){return '<span>'+t('Mass','質量')+': <b>'+a.p+'</b> g</span><span>'+t('Volume','體積')+': <b>'+a.n+'</b> cm³</span>';}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Amber Cargo Vault · Orion','琥珀貨艙 · Orion');
byId('progress').textContent=t('Cargo seals restored','已修復貨物封印')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Cargo seal ','貨物封印 ')+(stage+1);
byId('reference').innerHTML=inventory(q.reference);
byId('samples').innerHTML=q.options.map((a,i)=>'<button data-sample="'+i+'" aria-pressed="'+(selected===i)+'" '+(solved?'disabled':'')+'><strong>'+t('Record ','紀錄 ')+String.fromCharCode(65+i)+'</strong>'+inventory(a)+'</button>').join('');
byId('selection').textContent=selected===null?t('Choose a cargo record, then compare densities.','選擇貨物紀錄，再比較密度。'):t('Selected record ','已選紀錄 ')+String.fromCharCode(65+selected);
byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('Equal mass per unit volume! The cargo seal shines.','每單位體積的質量相同！貨物封印亮起來了。'):checked?(selected===null?t('Choose a record first.','請先選擇一份紀錄。'):t('The density differs. Compare mass for each cubic centimetre, not mass alone.','密度不同。比較每立方厘米的質量，不要只比較總質量。')):'';
const clues=[t('Two objects can have different masses but the same mass per unit volume.','兩件物件的質量可以不同，但每單位體積的質量相同。'),t('Density = mass ÷ volume. Compare the two quotients.','密度 = 質量 ÷ 體積。比較兩個商。'),t('The reference density is ','參考密度是 ')+(q.reference.p/q.reference.n)+' g/cm³.'];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Ambermass Sigil saved.','已儲存琥衡符印。');}
byId('samples').onclick=e=>{const b=e.target.closest('[data-sample]');if(b)choose(Number(b.dataset.sample));};byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('ambermass');render();if(solved&&stage<2)byId('next').focus();};
byId('next').onclick=()=>{if(!solved||stage>=2)return;stage++;resetPanel();byId('samples').querySelector('button').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('ambermass');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('density',variant);
  savedVariant = OrionProgress.variant('density');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('density');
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
