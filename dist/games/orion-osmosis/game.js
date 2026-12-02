 'use strict';
const byId=id=>document.getElementById(id),t=OrionI18n.t;
let variant=OrionProgress.variant('osmosis'),savedVariant=variant,savedTarget=OrionProgress.read().hashTarget;
let stage=0,selected=null,hintDepth=0,solved=false,cluesOpen=false,saveFailed=false,checked=false;
const orders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function challenge(){const mode=orders[variant][stage],low=2+variant,high=low+3;return {a:mode===0?high:low,b:mode===1?high:low};}
const labels=()=>[t('← Net water toward A','← 水的淨移動向 A'),t('Net water toward B →','水的淨移動向 B →'),t('⇄ No net movement','⇄ 沒有淨移動')];
function answer(){const q=challenge();return q.a>q.b?0:q.a<q.b?1:2;}
function resetPanel(){selected=null;hintDepth=0;solved=cluesOpen=saveFailed=checked=false;render();}
function choose(i){if(solved||!Number.isInteger(i)||i<0||i>=3)return;selected=selected===i?null:i;checked=false;render();byId('samples').querySelector('[data-sample="'+i+'"]').focus();}
function matches(){return selected===answer();}
function render(){const q=challenge(),complete=solved&&stage===2;window.OrionDiscovery?.update(complete);document.title=t('The Membrane Fountain · Orion','薄膜泉庭 · Orion');
byId('progress').textContent=t('Seals restored','已修復封印')+' · '+(stage+Number(solved))+' / 3';byId('progress').parentElement.classList.toggle('complete',complete);byId('stageTitle').textContent=t('Chamber ','小室 ')+(stage+1);
byId('reference').innerHTML=['a','b'].map(k=>'<div class="chamber"><h3>'+k.toUpperCase()+'</h3><div class="particles" aria-hidden="true">'+Array(q[k]).fill('<i>◆</i>').join('')+'</div><span>'+t('Solute particles: ','溶質粒子：')+'<b>'+q[k]+'</b></span><small>'+t('Same starting solution volume','起始溶液體積相同')+'</small></div>').join('');
byId('samples').innerHTML=labels().map((a,i)=>'<button data-sample="'+i+'" aria-pressed="'+(selected===i)+'" '+(solved?'disabled':'')+'>'+a+'</button>').join('');
byId('selection').textContent=selected===null?t('Choose a prediction, then test.','選擇預測，再測試。'):t('Prediction: ','預測：')+labels()[selected];byId('reset').disabled=solved;
byId('feedback').textContent=solved?(answer()===2?t('Balanced! Water still crosses both ways, with no net movement.','平衡了！水仍向兩邊通過，但沒有淨移動。'):t('The initial net movement matches your prediction. Water can still cross both ways.','起初的淨移動符合你的預測。水仍可向兩邊通過。')):checked?(selected===null?t('Choose a prediction first.','請先選擇一項預測。'):t('Try again. Compare solute amounts in these equal starting volumes.','再試一次。比較相同起始體積中的溶質數量。')):'';
const clues=[t('Only water can cross this membrane. The dissolved particles stay on their own sides.','只有水可通過這層薄膜，溶質粒子留在原來的一邊。'),t('At equal pressure in this model, water initially moves in net toward the more concentrated solution. Equal concentrations give no net movement.','在此模型的相同壓力下，水起初的淨移動朝向較濃的溶液。濃度相同就沒有淨移動。'),labels()[answer()]];
byId('hints').innerHTML=clues.slice(0,hintDepth).map(x=>'<li>'+x+'</li>').join('');byId('clues').hidden=!cluesOpen;byId('hint').setAttribute('aria-expanded',String(cluesOpen));byId('hint').setAttribute('aria-label',t('Reveal the next clue','顯示下一個提示'));byId('hint').hidden=byId('check').hidden=solved;byId('next').hidden=!solved||complete;byId('reward').hidden=!complete;byId('retrySave').hidden=!saveFailed;byId('saved').textContent=saveFailed?t('You earned the sigil. Try saving again.','已獲得符印，請再試儲存。'):t('Waterpass Sigil saved.','已儲存透水符印。');}
byId('samples').onclick=e=>{const b=e.target.closest('[data-sample]');if(b)choose(Number(b.dataset.sample));};byId('reset').onclick=()=>{if(!solved)resetPanel();};
byId('check').onclick=()=>{if(solved)return;checked=true;solved=matches();if(solved)cluesOpen=false;if(solved&&stage===2)saveFailed=!OrionProgress.earn('waterpass');render();if(solved&&stage<2)byId('next').focus();};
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
  if (solved && stage === 2) saveFailed = !OrionProgress.earn('waterpass');
  render();
};
byId('replay').onclick = () => {
  variant = OrionProgress.nextVariant('osmosis',variant);
  savedVariant = OrionProgress.variant('osmosis');
  stage = 0;
  resetPanel();
};
function syncProgress() {
  const current = OrionProgress.read();
  const next = OrionProgress.variant('osmosis');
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
