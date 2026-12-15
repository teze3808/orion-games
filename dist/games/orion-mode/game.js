 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('mode'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,selected=[],grouped=false,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
const names=[['Spiral','螺旋'],['Fan','扇形'],['Cone','錐形'],['Oval','橢圓']];
function label(i){return 'ABCD'[i]+' · '+t(...names[i]);}
function challenge(){const base=[[3,1,2,1],[3,3,1,2],[3,3,3,1]][stage],counts=base.map((_,i)=>base[(i+variant+stage)%4]+Math.floor(variant/4));const records=[];for(let j=0;j<Math.max(...counts);j++)for(let i=0;i<4;i++)if(j<counts[i])records.push(i);return records;}
function frequencies(){const counts=[0,0,0,0];challenge().forEach(i=>counts[i]++);return counts;}
function answer(){const c=frequencies();return c.map((_,i)=>i).filter(i=>c[i]===Math.max(...c));}
function resetPanel(){selected=[];grouped=false;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function choose(i){if(solved||!Number.isInteger(i)||i<0||i>3)return;selected=selected.includes(i)?selected.filter(n=>n!==i):[...selected,i];checked=false;render();byId('choices').querySelector('[data-kind="'+i+'"]').focus();}
function matches(){const a=answer();return selected.length===a.length&&new Set(selected).size===selected.length&&selected.every(i=>a.includes(i));}
function render(){const complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Shellsong Archive · Orion','貝歌檔案館 · Orion');
byId('progress').textContent=t('Shell records restored','已修復貝殼紀錄')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Record ','紀錄 ')+(stage+1);
byId('records').setAttribute('aria-label',t('Shell record','貝殼紀錄'));const data=challenge();if(grouped)data.sort((a,b)=>a-b);byId('records').innerHTML=data.map(i=>'<li aria-label="'+label(i)+'" class="shell s'+i+'">'+'ABCD'[i]+'</li>').join('');
byId('group').textContent=grouped?t('Restore record order','還原紀錄次序'):t('Group matching codes','把相同代碼放在一起');byId('group').setAttribute('aria-pressed',String(grouped));
byId('choices').innerHTML=names.map((_,i)=>'<button data-kind="'+i+'" aria-pressed="'+selected.includes(i)+'" '+(solved?'disabled':'')+'>'+label(i)+(selected.includes(i)?' ✓':'')+'</button>').join('');
byId('selection').textContent=selected.length?t('Selected: ','已選：')+selected.map(label).join(' / '):t('No shell types selected yet.','尚未選擇貝殼類型。');byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('Record restored! Most frequent: ','紀錄已修復！出現最多的是：')+answer().map(label).join(' / '):checked?t('Count every code. Select all types tied for the highest count, and no others.','數一數各代碼。選出所有並列最高次數的類型，不要選其他類型。'):'';
const clues=[t('Each tile is one recorded shell. Grouping equal codes may help you count.','每個小牌代表一個已記錄的貝殼。把相同代碼放在一起，有助點算。'),t('Compare the counts. The most frequent type is a mode. If several share the highest count, include them all.','比較次數。出現最多的類型是眾數。若幾種同樣最多，就全部選出。'),frequencies().map((n,i)=>'ABCD'[i]+': '+n).join(' · ')+' — '+t('Select ','選擇 ')+answer().map(label).join(' / ')];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Shellvoice Sigil saved.','已儲存貝語符印。');}
byId('choices').onclick=e=>{const b=e.target.closest('[data-kind]');if(b)choose(Number(b.dataset.kind));};byId('reset').onclick=()=>{if(!solved)resetPanel();};byId('group').onclick=()=>{grouped=!grouped;render();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('shellvoice');render();if(solved&&stage<2)byId('next').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('shellvoice');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('mode',variant);
  savedVariant = OrionProgress.variant('mode');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('mode');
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
