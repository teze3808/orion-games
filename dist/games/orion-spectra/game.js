 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('spectra'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,selected=null,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){const target=[0,2,5,7].slice(0,stage+2).map(n=>(n+variant)%8).sort((a,b)=>a-b),extra=Array.from({length:8},(_,i)=>i).find(i=>!target.includes(i));let options=[target.slice(),target.slice(1).concat(extra).sort((a,b)=>a-b),target.concat(extra).sort((a,b)=>a-b)];const shift=(variant+stage)%3;options=options.slice(shift).concat(options.slice(0,shift));return {target,options};}
function resetPanel(){selected=null;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function choose(i){if(solved||!Number.isInteger(i)||i<0||i>=3)return;selected=selected===i?null:i;checked=false;render();byId('samples').querySelector('[data-sample="'+i+'"]').focus();}
function matches(){const q=challenge(),s=q.options[selected];return !!s&&s.length===q.target.length&&s.every((n,i)=>n===q.target[i]);}
function spectrum(lines,dark){return '<div class="spectrum '+(dark?'absorption':'emission')+'" aria-hidden="true">'+Array.from({length:8},(_,i)=>'<span style="--tone:hsl('+(280-i*40)+' 85% 65%)"><i class="'+(lines.includes(i)?'line':'')+'"></i><small>'+(i+1)+'</small></span>').join('')+'</div><span class="positions">'+t(dark?'Dark lines: ':'Bright lines: ',dark?'暗線位置：':'亮線位置：')+lines.map(n=>n+1).join(' · ')+'</span>';}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Starlight Archive · Orion','星光檔案館 · Orion');
byId('progress').textContent=t('Records restored','已修復紀錄')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Observation ','觀測 ')+(stage+1);
byId('reference').innerHTML=spectrum(q.target,true);
byId('samples').innerHTML=q.options.map((a,i)=>'<button data-sample="'+i+'" aria-pressed="'+(selected===i)+'" '+(solved?'disabled':'')+'><strong>'+t('Reference ','參考 ')+String.fromCharCode(65+i)+'</strong>'+spectrum(a,false)+'</button>').join('');
byId('selection').textContent=selected===null?t('Select a reference, then compare.','選擇一份參考，再比較。'):t('Selected reference ','已選參考 ')+String.fromCharCode(65+selected);byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('Every line position matches! The archive seal lights up.','每條譜線位置都吻合！檔案館封印亮起來了。'):checked?(selected===null?t('Choose a reference first.','請先選擇一份參考。'):t('Some line positions differ. Check for extra or missing lines, then try again.','有些譜線位置不同。檢查多出的或缺少的譜線，再試一次。')):'';
const clues=[t('Compare the positions, not whether the lines look bright or dark.','比較位置，不要只看譜線是亮還是暗。'),t('The correct reference has a bright line at every dark-line position, with no extra lines in this model.','在這個模型中，正確參考在每個暗線位置都有亮線，沒有多餘的譜線。'),t('Look for positions ','找找這些位置：')+q.target.map(n=>n+1).join(' · ')];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Lightprint Sigil saved.','已儲存光紋符印。');}
byId('samples').onclick=e=>{const b=e.target.closest('[data-sample]');if(b)choose(Number(b.dataset.sample));};byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('lightprint');render();if(solved&&stage<2)byId('next').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('lightprint');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('spectra',variant);
  savedVariant = OrionProgress.variant('spectra');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('spectra');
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
