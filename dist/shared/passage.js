// A tile stores its open sides as bits, clockwise from north.
(() => {
  const rotate = mask => ((mask << 1) & 15) | (mask >> 3);
  const directions = [1,2,4,8];
  const paths = [
    [3,0,1,2,5], [3,6,7,8,5], [3,0,1,4,7,8,5],
    [3,6,7,4,1,2,5], [3,4,1,2,5], [3,4,7,8,5],
    [3,0,1,4,5], [3,6,7,4,5]
  ];
  function build(path) {
    const tiles = Array.from({length:9},()=>Math.random()<.5 ? 3 : 5);
    path.forEach((cell,i)=>{
      const side = next => ({'-3':1,1:2,3:4,'-1':8})[next-cell];
      tiles[cell] = (i ? side(path[i-1]) : 8) | (i+1<path.length ? side(path[i+1]) : 2);
    });
    return tiles;
  }
  function trace(tiles) {
    let cell=3, entry=8;
    const lit=[];
    while (!lit.includes(cell) && (tiles[cell] & entry)) {
      lit.push(cell);
      const exit=tiles[cell]^entry;
      if(cell===5 && exit===2) return {lit,won:true};
      if((cell%3===0 && exit===8)||(cell%3===2 && exit===2)) break;
      cell+=({1:-3,2:1,4:3,8:-1})[exit];
      entry=rotate(rotate(exit));
    }
    return {lit,won:false};
  }
  function scramble(previous) {
    const index=(previous+1+Math.floor(Math.random()*(paths.length-(previous>=0?1:0))))%paths.length;
    const tiles=build(paths[index]).map(mask=>{
      for(let n=Math.floor(Math.random()*4);n>0;n--) mask=rotate(mask);
      return mask;
    });
    // Always start with the source disconnected.
    while(tiles[3]&8) tiles[3]=rotate(tiles[3]);
    return {tiles,index};
  }
  function attach(panel,t,pause) {
    const board=panel.querySelector('.light-grid'), status=panel.querySelector('output');
    const again=panel.querySelector('button');
    let index=-1,tiles;
    function paint(){
      if(!tiles)return;
      const {lit,won}=trace(tiles);
      const names=[t('up','上'),t('right','右'),t('down','下'),t('left','左')];
      Array.from(board.children).forEach((button,i)=>{
        const sides=directions.map((bit,n)=>tiles[i]&bit ? names[n] : '').filter(Boolean).join(' · ');
        button.classList.toggle('powered',lit.includes(i));
        button.setAttribute('aria-label',t(`Tile ${i+1}, ${sides}`,`第 ${i+1} 格，${sides}`)+(lit.includes(i)?t(', lit','，已亮起'):''));
        button.setAttribute('aria-disabled',String(won));
        button.innerHTML='<svg viewBox="0 0 50 50" aria-hidden="true">'+
          ['25 0','50 25','25 50','0 25'].map((end,n)=>tiles[i]&directions[n]?'<path d="M25 25 L'+end+'"/>':'').join('')+
          '<circle cx="25" cy="25" r="5"/></svg>';
      });
      panel.classList.toggle('unsealed',won);
      status.textContent=won?t('The secret passage opens! You lit the gate.','密道打開了！你點亮了城門。'):
        t(`${lit.length} tiles glowing · Connect the two stars.`,`亮起了 ${lit.length} 格 · 把兩顆星連起來。`);
      again.textContent=t('Shuffle puzzle','換個謎題');
    }
    function shuffle(){
      ({index,tiles}=scramble(index));
      paint();
    }
    for(let i=0;i<9;i++){
      const button=document.createElement('button');
      button.type='button';
      button.onclick=()=>{
        if(trace(tiles).won)return;
        tiles[i]=rotate(tiles[i]);
        paint();
      };
      board.append(button);
    }
    again.onclick=shuffle;
    panel.ontoggle=()=>{if(panel.open){pause();if(!tiles)shuffle();}};
    return {paint,reset(){panel.open=false;tiles=null;}};
  }
  window.OrionPassage={attach,build,trace,rotate,paths,scramble};
})();
