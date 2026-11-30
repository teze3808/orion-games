 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
const plants=[['Pine','松樹'],['Oak','橡樹'],['Fern','蕨'],['Lotus','蓮花'],['Moss','苔蘚'],['Rose','玫瑰']];
let variant=OrionProgress.variant('sets'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,selected=[],hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
function challenge(){const k=(variant+stage)%6;return {a:[k,(k+1)%6,(k+2)%6],b:[(k+1)%6,(k+2)%6,(k+3)%6]};}
function answer(){const q=challenge();return plants.map((_,i)=>i).filter(i=>stage===0?q.a.includes(i)&&q.b.includes(i):stage===1?q.a.includes(i)||q.b.includes(i):q.a.includes(i)&&!q.b.includes(i));}
function resetPanel(){selected=[];hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function choose(i){if(solved||!Number.isInteger(i)||i<0||i>=plants.length)return;selected=selected.includes(i)?selected.filter(n=>n!==i):[...selected,i];checked=false;render();byId('choices').querySelector('[data-plant="'+i+'"]').focus();}
function matches(){const expected=answer();return selected.length===expected.length&&new Set(selected).size===selected.length&&selected.every(i=>expected.includes(i));}
const name=i=>t(...plants[i]);
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Twin Garden Ledger · Orion','雙園名冊 · Orion');
byId('progress').textContent=t('Pages restored','已修復頁面')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Page ','頁面 ')+(stage+1);
for(const key of ['a','b'])byId('list'+key).innerHTML=q[key].map(i=>'<li data-plant="'+i+'">'+name(i)+'</li>').join('');
byId('goal').textContent=[t('Choose every plant listed in BOTH gardens.','選出兩個花園名冊都有的所有植物。'),t('Choose every plant listed in EITHER garden, including those in both.','選出至少一個花園名冊有的所有植物，包括兩園都有的。'),t('Choose every plant in garden A but NOT in garden B.','選出花園 A 名冊有、但花園 B 名冊沒有的所有植物。')][stage];
byId('choices').innerHTML=plants.map((_,i)=>'<button data-plant="'+i+'" aria-pressed="'+selected.includes(i)+'" '+(solved?'disabled':'')+'>'+name(i)+(selected.includes(i)?' ✓':'')+'</button>').join('');
byId('selection').textContent=t('Selected: ','已選：')+(selected.length?selected.map(name).join(' · '):t('None','尚未選擇'));byId('reset').disabled=solved;
byId('feedback').textContent=solved?t('Every entry matches the request. The ledger seal shines!','每項都符合要求，名冊封印亮起來了！'):checked?t('The selection has missing or extra entries. Compare each name with both lists.','選擇有遺漏或多選。把每個名稱與兩份名冊比較。'):'';
const clues=[t('Check one plant at a time: is it in A, in B, in both, or in neither?','逐一檢查植物：它在 A、B、兩者，還是都不在？'),[t('Both means the intersection: keep only names shared by A and B.','兩者都有就是交集：只留下 A 和 B 共有的名稱。'),t('Either means the union: gather all names from A and B, counting each name once.','至少一者有就是聯集：合併 A 和 B 的名稱，每個名稱只記一次。'),t('A but not B means set difference: start with A and remove names also in B.','A 有但 B 沒有就是差集：從 A 開始，移除 B 也有的名稱。')][stage],answer().map(name).join(' · ')];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Commonleaf Sigil saved.','已儲存共葉符印。');}
byId('choices').onclick=e=>{const b=e.target.closest('[data-plant]');if(b)choose(Number(b.dataset.plant));};byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('commonleaf');render();if(solved&&stage<2)byId('next').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('commonleaf');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('sets',variant);
  savedVariant = OrionProgress.variant('sets');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('sets');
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
