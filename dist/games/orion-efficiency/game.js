 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('efficiency'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,selected=null,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){const k=variant+2;let options=(stage===0?[[20,10],[20,15],[20,12]]:stage===1?[[20,12],[16,12],[24,12]]:[[10,8],[20,12],[5,3]]).map(([input,useful])=>({input:input*k,useful:useful*k}));const shift=(variant+stage)%3;options=options.slice(shift).concat(options.slice(0,shift));return {options};}
function resetPanel(){selected=null;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function choose(i){if(solved||!Number.isInteger(i)||i<0||i>=challenge().options.length)return;selected=selected===i?null:i;checked=false;render();byId('samples').querySelector('[data-sample="'+i+'"]').focus();}
function matches(){const q=challenge(),s=q.options[selected];return !!s&&q.options.every(a=>s.useful*a.input>=a.useful*s.input);}
function inventory(a){return '<span>'+t('Input','輸入')+': <b>'+a.input+'</b> J</span><span>'+t('Useful work','有用功')+': <b>'+a.useful+'</b> J</span>';}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Sunstone Engine Hall · Orion','日晶動力廳 · Orion');
byId('progress').textContent=t('Engine seals restored','已修復動力封印')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Engine trial ','動力試驗 ')+(stage+1);
const chosen=q.options[selected];byId('reference').hidden=!chosen;
if(chosen)byId('reference').innerHTML='<div>'+t('Energy account','能量帳目')+': '+chosen.input+' J = '+chosen.useful+' J + '+(chosen.input-chosen.useful)+' J</div><div class="energybar" aria-hidden="true"><span style="width:'+(100*chosen.useful/chosen.input)+'%"></span></div><small>'+t('Gold: useful work · Blue: other transfers','金色：有用功 · 藍色：其他能量轉移')+'</small>';
byId('samples').innerHTML=q.options.map((a,i)=>'<button data-sample="'+i+'" aria-pressed="'+(selected===i)+'" '+(solved?'disabled':'')+'><strong>'+t('Engine ','動力機 ')+String.fromCharCode(65+i)+'</strong>'+inventory(a)+'</button>').join('');
byId('selection').textContent=selected===null?t('Select an engine to inspect its energy account.','選擇動力機，查看能量帳目。'):t('Selected engine ','已選動力機 ')+String.fromCharCode(65+selected);
byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('This engine has the highest useful share. The seal shines!','這部動力機的有用能量比例最高，封印亮起來了！'):checked?(selected===null?t('Choose an engine first.','請先選擇動力機。'):t('Another engine turns a greater share of its input into useful work. Compare the fractions.','另一部動力機把較大比例的輸入變成有用功。試比較比例。')):'';
const clues=[t('Compare the useful part of each whole input, not just the largest useful amount.','比較每份總輸入中有用的部分，不要只看最大的有用能量。'),t('Efficiency = useful work ÷ input energy. Multiply by 100 for a percentage.','效率 = 有用功 ÷ 輸入能量。乘以 100 就是百分比。'),q.options.map((a,i)=>String.fromCharCode(65+i)+': '+Math.round(100*a.useful/a.input)+'%').join(' · ')];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Sunwork Sigil saved.','已儲存日功符印。');}
byId('samples').onclick=e=>{const b=e.target.closest('[data-sample]');if(b)choose(Number(b.dataset.sample));};byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('sunwork');render();if(solved&&stage<2)byId('next').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('sunwork');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('efficiency',variant);
  savedVariant = OrionProgress.variant('efficiency');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('efficiency');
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
