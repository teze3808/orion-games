(() => {
  'use strict';
  const id=document.body.dataset.mission;
  const scene=document.querySelector('.gate-art,.vault-art,.harbor,main .scene');
  const t=OrionI18n.t;
  if(!scene||!OrionTrials[id])return;
  const img=scene.querySelector('img');
  const src=img?.src || getComputedStyle(scene).backgroundImage.match(/url\(["']?([^"')]+)/)?.[1];
  if(!src)return;

  // Keep the original status strip and its event handlers.
  const main=document.querySelector('main');
  const frame=()=>{
    const rows=getComputedStyle(main).gridTemplateRows.split(' ');
    if(rows.length===4 && getComputedStyle(main).display==='grid')main.classList.add('framed-grid');
  };
  frame();
  window.addEventListener('resize',frame);
  new ResizeObserver(frame).observe(main);
  const focus={phases:44,dew:58,doors:52,momentum:54,percent:47,pendulum:62,pressure:64,fox:60,maze:55,echo:55,levers:52,water:50,foodchains:65,ink:61,mist:62,moonphases:40,lightyears:59,buoyancy:58,pitch:49,transit:42,quadrats:62,dna:51,reactions:68,packets:61,keys:60,ph:58,caravan:64,bridges:57,light:59,airship:54};
  const y=focus[id]||52;
  const style=document.createElement('style');
  style.textContent=`
    @media(min-width:700px) and (min-height:650px){
      body.play-layout main.framed-grid{grid-template-rows:44px auto clamp(182px,25vh,258px) minmax(0,1fr)!important;min-height:760px}
    }
    body main .expedition-picture{isolation:isolate;position:relative!important;overflow:hidden;--art:url("${src}");background:#0b2029!important}
    body main .expedition-picture:before{content:"";display:block!important;position:absolute;inset:-12px;background:var(--art) center/cover!important;filter:blur(9px) brightness(.48);z-index:-2;pointer-events:none}
    body main .expedition-picture .landscape{position:absolute;inset:0 0 31px;z-index:-1;background:var(--art) center/contain no-repeat;pointer-events:none}
    body main .expedition-picture>img{position:absolute!important;inset:0!important;width:100%!important;height:calc(100% - 31px)!important;object-fit:contain!important;object-position:center!important;z-index:-1}
    body main .expedition-picture:after{pointer-events:none}
    body main .expedition-picture:not(.legacy){height:clamp(200px,28vh,320px)!important}
    @media(min-width:700px){
      body main .expedition-picture .landscape,body main .expedition-picture>img{
        inset:0 0 31px!important;margin:auto!important;width:min(100%,max(520px,54%))!important;
        height:calc(100% - 31px)!important;object-fit:cover!important;object-position:50% ${y}%!important;
        background-size:cover;background-position:50% ${y}%;mask-image:linear-gradient(90deg,transparent,black 14%,black 86%,transparent)}
      body main .expedition-picture.legacy .landscape{width:min(100%,max(410px,42%))!important}
    }
    @media(max-width:699px){
      body main .expedition-picture .landscape{background-size:cover;background-position:50% ${y}%}
      body main .expedition-picture>img{object-fit:cover!important;object-position:50% ${y}%!important}
      body main .expedition-picture{height:clamp(180px,53vw,265px)!important}
      body main .expedition-picture:not(.legacy){height:clamp(180px,53vw,265px)!important}
    }
  `;
  document.head.append(style);
  scene.classList.add('expedition-picture');
  if(!img){
    scene.classList.add('legacy');
    const landscape=document.createElement('div');
    landscape.className='landscape';
    scene.prepend(landscape);
  }
  if(scene.getAttribute('role')==='img')scene.setAttribute('role','group');
  const host=document.createElement('orion-kit');
  host.style.cssText='position:absolute;inset:6px 6px auto 6px;z-index:2;display:block;pointer-events:none';
  scene.append(host);
  const root=host.attachShadow({mode:'open'});
  root.innerHTML=`<style>
    *{box-sizing:border-box}
    :host,dialog{font:16px/1.38 system-ui,sans-serif;letter-spacing:normal;color:#fff4d9;text-align:left}
    nav,header,footer{display:flex;align-items:center;justify-content:space-between;gap:6px}
    button,dialog{pointer-events:auto}
    button{cursor:pointer;border:1px solid #b59b64;background:#0a2233f2;color:#ffe5a9;border-radius:12px;min-height:44px;min-width:44px;font:650 15px/1.25 system-ui;padding:7px 11px;touch-action:manipulation}
    nav button{font-size:14px;backdrop-filter:blur(8px);box-shadow:0 2px 12px #0005}
    button:hover{background:#28516a}button:focus-visible{outline:3px solid #fff;outline-offset:2px}
    button:disabled{opacity:.5;cursor:default}
    dialog{padding:0;width:min(520px,95vw);max-width:none;max-height:95dvh;overflow:auto;border:1px solid #d2b576;border-radius:20px;background:#0c2330;box-shadow:0 24px 80px #0009}
    dialog::backdrop{background:#020f19de;backdrop-filter:blur(5px)}
    header{padding:10px 14px;background:#0a1d28;position:sticky;top:0;z-index:2}
    strong{font:650 18px/1.2 Georgia,serif;color:#ffe0a1}
    #quest-art{width:min(96vw,150dvh);background:#09171f}
    #quest-art img{display:block;width:100%;max-height:calc(94dvh - 72px);object-fit:contain}
    article{padding:14px;background:linear-gradient(#0c2330b8,#0c2330 52%),url("${src}") center top/100% auto no-repeat}
    p{margin:0 0 12px;text-shadow:0 1px 4px black;font-weight:600}
    #quest-screen{background:linear-gradient(125deg,#0b1d26ed,#143d44f5);box-shadow:inset 0 0 24px #02161d87;border:1px solid #76a69e;border-radius:16px;padding:14px 6px;text-align:center;overflow-wrap:anywhere}
    output{display:block;color:#a2f6df;white-space:pre-wrap;font:600 clamp(16px,4.4vw,21px)/1.42 ui-monospace,monospace}
    #quest-keys{display:grid;gap:8px;margin:12px 0}
    #quest-keys button{min-width:0;min-height:50px;font-size:17px;overflow-wrap:anywhere;background:linear-gradient(#2a5864,#153240);color:#fff6df;box-shadow:0 3px #031620}
    #quest-keys button:hover,#quest-keys button.on{background:#9ff1d9;color:#09292a}
    #quest-keys button:active{transform:translateY(2px)}
    #quest-feedback{font-weight:bold;color:#ffe398;text-align:center;margin:12px 0}
    footer{flex-wrap:wrap}
    .gold{background:linear-gradient(#ffeaba,#e6b963);color:#14232a}
    .gold:hover{background:#fff2bf}
    input{width:94%;margin:0 auto;display:block;accent-color:#ffd785;height:42px;cursor:grab}
    [hidden]{display:none!important}
    #quest-keys.tiles{gap:4px;max-width:250px;margin:12px auto;touch-action:none}
    #quest-keys.tiles button{aspect-ratio:1;font-size:18px;padding:3px}
    #quest-keys.tiles button.on{background:radial-gradient(#fff9c8,#e7ac46);box-shadow:0 0 15px #ffd66b55}
    #quest-visual svg [data-move]{cursor:pointer;pointer-events:all}
    svg{display:block;width:100%;height:80px;margin:0 auto 8px}
    .won #quest-screen{border-color:#f8ce72;box-shadow:0 0 24px #ffbf4c55}
    @media(prefers-reduced-motion:no-preference){
      .won #quest-feedback{animation:shine .6s ease-out}
      @keyframes swing{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}} @keyframes shine{from{transform:scale(.8);opacity:0}}
    }
  </style>
  <nav><button id="quest-start"></button><button id="quest-zoom">⛶</button></nav>
  <dialog id="quest-art" aria-labelledby="quest-caption"><header><strong id="quest-caption"></strong><button>×</button></header></dialog>
  <dialog id="quest-trial" aria-labelledby="quest-title"><header><strong id="quest-title"></strong><button id="quest-lang"></button><button>×</button></header>
    <article><p id="quest-goal"></p><div id="quest-screen"><div id="quest-visual" aria-hidden="true"></div><output></output><input hidden type="range"></div>
    <div id="quest-feedback" role="status"></div><div id="quest-keys"></div>
    <footer><button id="quest-undo">↶</button><button id="quest-reset"></button><button class="gold" id="quest-back"></button></footer></article>
  </dialog>`;
  const $=s=>root.querySelector(s);
  const art=$('#quest-art'),panel=$('#quest-trial'),keys=$('#quest-keys'),history=[];
  let g=OrionTrials[id](t),state=g.start;
  const slider=$('input');
  if(g.scale){
    Object.assign(slider,g.scale);
    slider.hidden=false;
    slider.oninput=()=>{if(!g.win(state))update(Number(slider.value))};
  }
  $('#quest-visual').onclick=e=>{
    const action=e.target.closest('[data-move]');
    if(action)play(Number(action.dataset.move));
  };
  // Paint adjacent cells with one continuous gesture, keeping native keyboard clicks.
  if(['pixels','area','reflection','runoff','fractions','primes'].includes(id)){
    keys.classList.add('tiles');
    let brush=null;
    keys.onpointerdown=e=>{
      const i=Array.from(keys.children).indexOf(e.target);
      if(i<0||e.button!==0||g.win(state))return;
      keys.setPointerCapture(e.pointerId);
      brush=state[i];
      play(i);
    };
    keys.onpointermove=e=>{
      if(brush===null||!keys.hasPointerCapture(e.pointerId))return;
      const i=Array.from(keys.children).findIndex(b=>{
        const r=b.getBoundingClientRect();
        return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
      });
      if(i>=0&&state[i]===brush)play(i);
    };
    keys.onlostpointercapture=()=>{brush=null};
  }
  function paint(){
    g=OrionTrials[id](t);
    const won=g.win(state);
    const title=document.querySelector('h1')?.textContent.trim()||document.title;
    $('#quest-caption').textContent=title;
    if(art.open)art.querySelector('img').alt=scene.getAttribute('aria-label')||title;
    $('#quest-zoom').ariaLabel=$('#quest-zoom').title=t('See full artwork','欣賞完整畫作');
    $('#quest-start').textContent=(won?'✓ ':'✦ ')+t('Side quest','支線挑戰');
    $('#quest-title').textContent=t('Side quest','支線挑戰');
    $('#quest-lang').textContent=t('繁中','EN');
    $('#quest-lang').ariaLabel=t('Switch to Traditional Chinese','切換至英文');
    for(const b of root.querySelectorAll('header button:last-child'))b.ariaLabel=t('Close','關閉');
    $('#quest-goal').textContent=g.goal;
    $('output').textContent=g.view(state);
    $('#quest-visual').innerHTML=diagram(id,state);
    if(g.scale){
      slider.value=state;
      slider.ariaLabel=g.goal;
      slider.setAttribute('aria-valuetext',g.view(state));
      slider.disabled=!!won;
    }
    $('#quest-undo').ariaLabel=$('#quest-undo').title=t('Undo last move','撤銷上一步');
    $('#quest-undo').disabled=!history.length;
    $('#quest-reset').textContent=t('Try again','再試一次');
    $('#quest-back').textContent=t('Main mission →','主線任務 →');
    $('#quest-feedback').textContent=won?t('✦ Solved! Return to the main mission for its sigil.','✦ 成功了！回到主線任務收集符印。'):'';
    panel.classList.toggle('won',!!won);
    const labels=typeof g.keys==='function'?g.keys(state):g.keys;
    keys.style.gridTemplateColumns='repeat('+g.cols+',minmax(0,1fr))';
    while(keys.children.length>labels.length)keys.lastChild.remove();
    labels.forEach((label,i)=>{
      let b=keys.children[i];
      if(!b){
        b=document.createElement('button');
        b.onclick=e=>{if(!keys.classList.contains('tiles')||!e.detail)play(i)};
        keys.append(b);
      }
      b.textContent=label;
      b.classList.toggle('on',String(label).startsWith('✓'));
      b.disabled=!!won;
    });
  }
  function play(i){
    if(g.win(state))return;
    update(g.move(state,i));
  }
  function update(next){
    const unchanged=JSON.stringify(next)===JSON.stringify(state);
    if(!unchanged){
      history.push(state);
      if(history.length>128)history.shift();
      state=next;
    }
    paint();
    if(unchanged)$('#quest-feedback').textContent=t('Try another move or undo.','試試其他操作，或撤銷上一步。');
    if(g.win(state))$('#quest-back').focus();
    else if(!root.activeElement)keys.firstChild.focus();
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      $('#quest-screen').animate([{transform:'scale(.975)',filter:'brightness(1.45)'},{transform:'none',filter:'none'}],{duration:300});
  }
  $('#quest-start').onclick=()=>{paint();panel.showModal();panel.scrollTop=0};
  $('#quest-zoom').onclick=()=>{
    const picture=new Image();
    picture.src=src;
    picture.alt=scene.getAttribute('aria-label')||$('#quest-caption').textContent;
    art.append(picture);
    art.showModal();
    art.onclose=()=>picture.remove();
  };
  $('#quest-lang').onclick=()=>OrionI18n.set(OrionI18n.lang==='en'?'zh-Hant':'en');
  $('#quest-undo').onclick=()=>{if(history.length)state=history.pop();paint()};
  $('#quest-reset').onclick=()=>{history.length=0;state=g.start;paint();keys.firstChild.focus()};
  $('#quest-back').onclick=()=>panel.close();
  for(const d of [art,panel])d.querySelector('header button:last-child').onclick=()=>d.close();
  window.addEventListener('orion-language',paint);
  paint();
  // Redraw from the same quantities used by the win conditions.
  function diagram(id,s){
    const gold='#ffce73',mint='#82efda',blue='#70acff',dark='#0c2230';
    const line=(x,y,X,Y,c=gold,w=3)=>`<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    const circle=(x,y,r,c=gold)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
    const rect=(x,y,w,h,c=blue)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/>`;
    const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
    const ring=(v,n,x=150,r=32)=>circle(x,40,r+4,gold)+circle(x,40,r+2,dark)+each(n,i=>circle(x+(r-5)*Math.sin(i*2*Math.PI/n),40-(r-5)*Math.cos(i*2*Math.PI/n),2,mint))+line(x,40,x+(r-6)*Math.sin(v*2*Math.PI/n),40-(r-6)*Math.cos(v*2*Math.PI/n))+circle(x,40,4);
    const bar=(n,max)=>rect(10,30,280,20,dark)+rect(10,30,280*n/max,20,mint);
    const bars=a=>each(a.length,i=>rect(12+i*278/a.length,74-60*a[i]/Math.max(...a,1),250/a.length,60*a[i]/Math.max(...a,1),i%2?mint:gold));
    let v='';
    switch(id){
      case 'midnight':v=ring(s,12,90)+ring(s+8,12,210);break;
      case 'modulo':v=ring(s,12);break;
      case 'bells':v=ring(s,4,90)+ring(s,6,210);break;
      case 'pitch':
        v=each(144,i=>line(6+2*i,40+27*Math.sin(i*s*Math.PI/72),8+2*i,40+27*Math.sin((i+1)*s*Math.PI/72),mint,2));break;
      case 'fox':{
        const end=s[0]*s[1]+1;
        v=each(14,i=>rect(3+21*i,55,18,9,i===7?gold:i<=end&&s[2]?mint:'#385868'));
        v+='<text font-size="20" x="'+(s[2]&&matchMedia('(prefers-reduced-motion: reduce)').matches?end*21:0)+'" y="47">🦊';
        if(s[2]&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
          const steps=Array.from({length:s[1]+1},(_,i)=>i*s[0]).concat(end);
          v+='<animateTransform attributeName="transform" type="translate" values="'+steps.map(n=>n*21+' 0').join(';')+'" dur="1.3s" fill="freeze"/>';
        }
        v+='</text>';break;
      }
      case 'binary':case 'carry':case 'xor':{
        v=each(4,i=>'<g data-move="'+i+'">'+circle(54+i*64,34,23,s[i]?gold:'#486275')+rect(44+i*64,59,20,9,mint)+'</g>');break;
      }
      case 'sleigh':{
        const weight=s.reduce((n,v,i)=>n+v*(i+2),0);
        v=line(22,66,270,66)+line(270,66,287,48)+each(4,i=>'<g data-move="'+i+'">'+rect(32+62*i,s[i]?55-8*i:9,48,8*(i+1),s[i]?gold:mint)+line(56+62*i,s[i]?55-8*i:9,56+62*i,s[i]?63:17+8*i,dark)+'</g>');
        if(weight>7)v+=line(18,75,280,75,'#ff7766');break;
      }
      case 'pendulum':
        v=line(100,6,200,6)+`<g style="transform-origin:150px 8px;animation:swing ${Math.sqrt(s)}s ease-in-out 4">${line(150,8,150,8+10*s,mint,2)+circle(150,8+10*s,9)}</g>`;break;
      case 'springs':
        v=line(20,15,20,65)+each(s,i=>line(20+12*i,40,26+12*i,i%2?25:55,mint)+line(26+12*i,i%2?25:55,32+12*i,40,mint))+rect(20+12*s,22,36,36,gold);break;
      case 'boyle':
        v=rect(22,5,s*30,70,'#295f79')+rect(22+s*30,5,8,70,gold)+line(30+s*30,40,292,40)+each(18,i=>circle(26+((i*31)%(s*30-6)),13+(i*23)%55,2.7,mint));break;
      case 'dew':case 'phases':
        v=rect(35,28,230,24,dark)+rect(36,31,228*(id==='dew'?(s-8)/16:(s+10)/120),18,s>(id==='dew'?12:50)?'#ff916c':blue)+circle(28,40,18,gold);break;
      case 'transit':v=circle(150,40,36,gold)+circle(150,40,32,'#ffed99')+circle(18+s*33,40,3.6,dark);break;
      case 'ink':v=rect(15,8,270,64,'#f8e6be')+line(22+21*s,12,22+21*s,68,blue)+circle(22+10.5*s,40,7,'#713295');break;
      case 'levers':case 'balance':{
        const d=id==='balance'?0:Math.sign(s[0]*s[1]-12)*14;
        v=line(20,46-d,280,46+d)+line(130,72,150,46,mint)+line(170,72,150,46,mint)+rect(88,26-d*.4,20,19,gold)+rect(140+(id==='balance'?52:s[1]*20),26+d*(id==='balance'?.4:s[1]/6.5),20,19,blue);break;
      }
      case 'ramp':{const x=24+Math.sqrt(s*s-1)*31;v=line(24,68,x,37)+line(x,37,x,68,mint)+line(24,68,x,68,mint)+rect(x-10,14,22,22,gold);break}
      case 'spectra':v=each(10,i=>rect(22+i*26,12,25,56,`hsl(${265-29*i} 68% 46%)`))+[4,7].map(i=>rect(31+i*26,12,6,26,'white')).join('')+[s,s+3].map(i=>rect(31+i*26,42,6,26,'white')).join('');break;
      case 'light':v=circle(150,40,36,'rgb('+s.map(x=>x*255).join(',')+')');break;
      case 'shadows':v=circle(15,40,8)+line(15,40,285,40-36/s)+line(15,40,285,40+36/s)+rect(10+45*s,34,10,12,mint)+rect(280,40-36/s,10,72/s,'#040810');break;
      case 'diffusion':case 'osmosis':{
        const liquid=id==='osmosis',n=liquid?s:s[1];
        v=rect(18,72-(liquid?n*12:60),126,liquid?n*12:60,'#20567c')+rect(156,72-(liquid?(6-n)*12:60),126,liquid?(6-n)*12:60,'#20567c')+line(150,6,150,liquid||!s[0]?74:22,mint);
        v+=liquid?circle(75,66,5)+circle(215,66,5)+circle(245,66,5):each(8,i=>circle(32+(i*27)%100+(i<n?0:138),22+(i*31)%45,5));break;
      }
      case 'recapture':v=each(s/10,i=>rect(11+28*i,12,24,56,i<3?gold:mint));break;
      case 'percent':v=bar(s,100)+line(108,22,108,58,gold);break;
      case 'efficiency':v=rect(10,30,280,20,gold)+rect(10,30,7*s,20,mint);break;
      case 'echo':v=line(14,36,14+s*.87,36)+line(14+s*.87,42,14,42,mint)+rect(14+s*.87,4,10,72,gold)+circle(14,39,7,mint);break;
      case 'seismic':v=bars([s/6,s/3]);break;
      case 'momentum':v=rect(131-s[0]*22,18,s[0]*22,16,gold)+rect(169,46,s[1]*22,24,mint)+line(150,6,150,74);break;
      case 'sort':case 'range':case 'median':case 'mean':case 'mode':v=bars(s);break;
      case 'dilution':case 'solutions':{
        const h=id==='solutions'?55:s*10;
        v=rect(79,74-h,142,h,blue)+each(id==='solutions'?s:12,i=>circle(89+(i*43)%122,id==='solutions'&&i>=5?73:71-(i*19)%(h-4),3,gold));break;
      }
      case 'probability':v=each(4,i=>circle(60+i*60,40,22,i>=s.length?dark:s[i]?blue:'#ff8476'));break;
      case 'angles':{
        const end=x=>[150+36*Math.cos(x*Math.PI/180),40-36*Math.sin(x*Math.PI/180)];
        const angles=[0,65,65+5*s[0],65+5*s[0]+5*s[1],180];
        v=angles.map((x,i)=>line(150,68,end(x)[0],end(x)[1]+28,[gold,blue,mint,'#ef9080',gold][i])).join('');break;
      }
      case 'isotopes':v=each(6+s,i=>circle(127+i%5*12,23+Math.floor(i/5)*15,6,i<6?gold:mint));break;
      case 'ions':v=each(8,i=>circle(130+(i%4)*13,31+Math.floor(i/4)*13,6))+each(s,i=>circle(150+60*Math.cos(i*2*Math.PI/s),40+32*Math.sin(i*2*Math.PI/s),5,mint));break;
      case 'bridges':case 'colouring':case 'maze':{
        const pts=[[30,40],[150,9],[150,71],[270,40]];
        const links=id==='colouring'?[[0,1],[1,2],[2,3],[3,0],[0,2]]:[[0,1],[1,3],[0,2],[2,3],[1,2]];

        if(id==='colouring')[pts[2],pts[3]]=[pts[3],pts[2]];
        v=links.map(([i,j],k)=>{
          const path=line(...pts[i],...pts[j],id==='bridges'&&!s[k]?'#526d76':gold);
          return id==='bridges'?'<g data-move="'+k+'">'+path+line(...pts[i],...pts[j],'transparent',18)+'</g>':path;
        }).join('')+pts.map(([x,y],i)=>{
          const node=circle(x,y,9,id==='colouring'?['#79919c','#ff754f',blue,gold][s[i]]:id==='maze'&&'ABCD'[i]===s[0]?gold:mint)
            +'<text x="'+x+'" y="'+(y+5)+'" font-size="14" text-anchor="middle" fill="#081525">'+('ABCD'[i])+'</text>';
          return id==='colouring'?'<g data-move="'+i+'">'+node+'</g>':node;
        }).join('');break;
      }
      default:return '';
    }
    return '<svg viewBox="0 0 300 80">'+v+'</svg>';
  }
})();
