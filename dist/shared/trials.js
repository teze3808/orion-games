// Independent pocket experiments. Each move returns a new state for undo.
// Goals and observations are localized again on language changes.
(() => {
 const trials = {};
 const sum = a => a.reduce((x,y)=>x+y,0);
 const span = n => Array.from({length:n},(_,i)=>i);
 const clamp = (n,max,min=0)=>Math.min(max,Math.max(min,n));
 const flip = (a,i)=>a.map((x,k)=>k===i?1-x:x);
 const dots = (n,c='◆')=>c.repeat(n)||'·';
 const grid = (a,w)=>a.map((x,i)=>(i && !(i%w)?'\n':'')+x+' ').join('').trim();
 function game(goal,start,keys,move,view,win,cols=2){
   return {goal,start,keys,move,view,win,cols};
 }
 function switches(goal,labels,view,win,cols=3){
   return game(goal,labels.map(()=>0),a=>labels.map((x,i)=>(a[i]?'✓ ':'')+x),flip,view,win,cols);
 }
 function pick(goal,labels,target,view,cols=3){
   return switches(goal,labels,view,a=>a.every((v,i)=>!!v===target.includes(i)),cols);
 }
 function sequence(goal,labels,order,view,cols=3){
   return game(goal,[],labels,(a,i)=>a.length>=order.length?[i]:a.includes(i)?a:[...a,i],
     a=>view(a)+'\n'+(a.map(i=>labels[i]).join(' → ')||'⋯')+(a.length===order.length&&a.join()!==order.join()?' ↶':''),
     a=>a.join()===order.join(),cols);
 }
 function dial(goal,start,labels,values,max,view,win,min=0){
   const model=game(goal,start,labels,(n,i)=>clamp(n+values[i],max,min),view,win,labels.length);
   model.scale={min,max,step:Math.min(...values.map(Math.abs))};
   return model;
 }
 function pair(goal,start,labels,limits,view,win){
   return game(goal,start,labels.flatMap(l=>[l+' −',l+' +']),
     (a,i)=>a.map((v,k)=>k===(i>>1)?clamp(v+(i%2?1:-1),limits[k]):v),view,win);
 }
 function cycle(goal,labels,symbols,view,win,cols=3){
   return game(goal,labels.map(()=>0),a=>labels.map((x,i)=>x+' '+symbols[a[i]]),
     (a,i)=>a.map((v,k)=>k===i?(v+1)%symbols.length:v),view,win,cols);
 }
 const clock=n=>String((n+24)%24).padStart(2,'0')+':00';
 const sign=n=>n>0?'+'+n:String(n);

 trials.phases=t=>dial(t('Melt ice, then turn the water to gas at normal pressure.','在標準大氣壓下融冰，再讓水變成氣體。'),-10,['−20 °C','+20 °C'],[-20,20],110,n=>n+' °C\n'+(n<0?'🧊':n<100?'💧':'♨'),n=>n>100,-10);
 trials.airship=t=>game(t('Visit both ports and return home. Sun moves clockwise, Moon goes back.','到訪兩個港口再回家。太陽順時針，月亮逆時針。'),[0,1],['☀','☾'],([p,m],i)=>{const n=(p+(i?2:1))%3;return [n,m|1<<n]},([p,m])=>['⌂','A','B'].map((x,i)=>(p===i?'🎈':m&1<<i?'✓':'○')+x).join(' ↻ '),([p,m])=>!p&&m===7);
 trials.midnight=t=>dial(t('Set the Hong Kong bell to midnight. It is eight hours ahead of UTC.','把香港的鐘調到午夜。香港比協調世界時快八小時。'),12,['−1 h','+1 h','+6 h'],[-1,1,6],23,n=>'UTC '+clock(n)+'\n🇭🇰 '+clock(n+8)+(n>=16?t(' next day',' 翌日'):''),n=>n===16);
 trials.dew=t=>dial(t('Cool the mirror to the dew point of 12 °C. Catch the first droplets.','把鏡面冷卻至露點 12 °C，接住第一批露珠。'),22,['❄ −3','☀ +1'],[-3,1],24,n=>n+' °C\n'+(n>12?'🪞':dots(13-n,'💧')),n=>n===12,8);
 trials.doors=t=>game(t('Toggle multiples of 2, 3 and 6 once each. Then choose a door that changed three times.','分別切換 2、3、6 的倍數門各一次。再選一扇變了三次的門。'),[0,0,0],a=>sum(a.slice(0,3))===3?['4','6','9']:[2,3,6].map((x,i)=>a[i]?'✓ ×'+x:'×'+x),(a,i)=>sum(a.slice(0,3))===3?[1,1,1,i===1?1:0]:a.map((v,j)=>+(v||i===j)),a=>grid(span(12).map(n=>sum(a.slice(0,3).map((v,i)=>v*((n+1)%[2,3,6][i]===0)))%2?'🟨':String(n+1)),4)+(a[3]===0?' ↶':''),a=>a[3]===1,3);
 trials.momentum=t=>pair(t('Two carts stick together. Stop them with equal opposite momenta. Both must move.','兩車碰撞後黏在一起。讓兩車以大小相同、方向相反的動量相撞後停下。'),[1,1],['2 kg →','← 3 kg'],[5,5],([a,b])=>a+' m/s 🚃 → ← 🚋 '+b+' m/s\nΣ p = '+sign(2*a-3*b)+' kg·m/s',([a,b])=>a>0&&2*a===3*b);
 trials.percent=t=>dial(t('Spend 35% of 80 coins on a sail. Each notch is five percentage points.','用 80 枚金幣的 35% 買帆。每格代表五個百分點。'),0,['−5','+5','+20'],[-5,5,20],100,n=>n+'%  🪙 '+n*4/5+' / 80\n'+dots(n/10|0,'▰'),n=>n===35);
 trials.lightyears=t=>game(t('Launch starlight. Send it exactly 9 light-years before opening the letter.','發出星光。讓光走過剛好 9 光年再開信。'),0,[t('1 year','1 年'),t('4 years','4 年'),'✉'],(a,i)=>i===2?(a===9?-1:0):a+[1,4][i],n=>'✦'+dots(n<0?9:Math.min(n,9),'─')+'✉\n'+(n<0?9:n)+t(' light-years',' 光年'),n=>n===-1,3);
 trials.sleigh=t=>switches(t('Pack at least 12 stars in a 7 kg sleigh. Each parcel shows kg / stars.','雪橇最多載 7 公斤，裝入最少 12 顆星。包裹標示公斤／星數。'),['2 / 3','3 / 5','4 / 7','5 / 8'],a=>'🛷 '+sum(a.map((v,i)=>v*(i+2)))+' kg\n★ '+sum(a.map((v,i)=>v*[3,5,7,8][i])),a=>sum(a.map((v,i)=>v*(i+2)))<=7&&sum(a.map((v,i)=>v*[3,5,7,8][i]))>=12,2);
 trials.pitch=t=>dial(t('Double the frequency of a 220 Hz tone. Watch the wave cycles in the same time.','把 220 Hz 的頻率加倍。觀察同一時間內的波形數目。'),2,['−110 Hz','+110 Hz'],[-1,1],6,n=>dots(n,'∿')+'\n'+110*n+' Hz',n=>n===4,1);
 trials.reefs=t=>game(t('Design a reef chart. Replace fish tokens from the first row until all three species have equal counts.','設計珊瑚礁圖表。把第一行的魚形籌碼換成其他籌碼，讓三種魚的數目相等。'),[6,0,0],['→ 🐠','→ 🐡'],([x,y,z],i)=>x>2?[x-1,y+(!i?1:0),z+i]:[x,y,z],a=>a.map((v,i)=>dots(v,['🐟','🐠','🐡'][i])).join('\n'),a=>a.every(v=>v===2));
 trials.bridges=t=>switches(t('Connect A to D along two separate routes so one broken bridge cannot stop you.','搭建兩條獨立路線從 A 到 D，斷一座橋仍能通行。'),['A–B','B–D','A–C','C–D','B–C'],a=>'A '+(a[0]?'━━':'⋯')+' B '+(a[1]?'━━':'⋯')+' D\nA '+(a[2]?'━━':'⋯')+' C '+(a[3]?'━━':'⋯')+' D\nB '+(a[4]?'━━':'⋯')+' C',a=>a.slice(0,4).every(Boolean),2);
 trials.salts=t=>pair(t('Build the smallest neutral group with aluminium and oxide ions.','用鋁離子和氧離子組成最小的電中性組合。'),[1,1],['Al³⁺','O²⁻'],[5,5],([a,b])=>dots(a,'⊕')+'  '+dots(b,'⊖')+'\n'+a+' × 3 − '+b+' × 2 = '+sign(3*a-2*b),([a,b])=>a===2&&b===3);
 trials.volume=t=>pair(t('Build a two-layer crate with space for 24 cubes. Change width and depth.','調整寬度和深度，做一個可放 24 個方塊的兩層箱子。'),[2,2],['↔','↕'],[6,5],([a,b])=>span(b).map(()=>dots(a,'▦')).join('\n')+'\n'+a+' × '+b+' × 2 = '+2*a*b,([a,b])=>a*b===12);
 trials.seismic=t=>dial(t('Find the station distance where the fast wave arrives 3 s before the slow one. Speeds are 6 and 3 km/s.','快波每秒 6 公里，慢波每秒 3 公里。找出兩者相差 3 秒到達的距離。'),6,['−6 km','+6 km'],[-6,6],36,n=>n+' km\nP '+dots(n/6,'━')+' '+n/6+' s\nS '+dots(n/3,'━')+' '+n/3+' s',n=>n===18,6);
 trials.colouring=t=>cycle(t('Colour the loop A–B–C–D–A and the diagonal A–C. Neighbours must differ.','替環路 A–B–C–D–A 及對角線 A–C 的端點上色。相鄰點不能同色。'),['A','B','C','D'],['○','▲','◆','★'],a=>grid([a[0],a[1],a[3],a[2]].map(i=>['○','🔺','🔷','⭐'][i]),2)+'\nA—B—C—D—A  •  A—C',a=>a.every(Boolean)&&a.every((v,i)=>v!==a[(i+1)%4])&&a[0]!==a[2],2);
 trials.transit=t=>dial(t('Slide an opaque planet across a star. Find the centre of the dip in brightness.','把不透光的行星移到恆星正中央，觀察亮度下降。'),0,['←','→'],[-1,1],8,n=>span(9).map(i=>n===i?'●':i>=3&&i<=5?'☀':'·').join(' ')+'\n'+(Math.abs(n-4)<2?'99%':'100%'),n=>n===4);
 trials.recapture=t=>dial(t('10 of 20 fish in a second sample are tagged. Adjust the estimate until 30 tagged fish give that fraction.','第二次抽樣的 20 條魚有 10 條帶標記。調整總數估計，使 30 條帶標記的魚佔同一比例。'),40,['−10','+10'],[-10,10],100,n=>'🐟 30 / '+n+' ≈ '+Math.round(3000/n)+'%',n=>n===60,30);
 trials.mode=t=>game(t('Add two sightings so the owl alone is most common.','增加兩次觀察記錄，讓貓頭鷹成為唯一出現最多的動物。'),[2,1,2],['🦊','🦉','🐇'],(a,i)=>a.map((n,k)=>n+(i===k&&sum(a)<7?1:0)),a=>a.map((v,i)=>['🦊','🦉','🐇'][i]+' '+dots(v)).join('\n'),a=>a[1]===3,3);
 trials.ohm=t=>pair(t('Tune an ideal resistor to 2 A with at least 6 V.','電壓至少為 6 V，把理想電阻的電流調到 2 A。'),[4,4],['V','Ω'],[12,8],([v,r])=>r?v+' V ÷ '+r+' Ω\n⚡ '+(v/r).toFixed(2)+' A':t('Choose a positive resistance','請選正電阻值'),([v,r])=>v>=6&&v===2*r);

 trials.budget=t=>game(t('Start with 8 L. Water both gardens and leave 3 L. Catch rain as needed.','從 8 公升開始，灌溉兩個花園後留下 3 公升。需要時接雨水。'),[8,0,0],['🌧 +2','🌷 −3','🌻 −4'],([n,a,b],i)=>!i?[Math.min(16,n+2),a,b]:i===1?[Math.max(0,n-(a?0:3)),1,b]:[Math.max(0,n-(b?0:4)),a,1],([n,a,b])=>n+' L '+dots(n,'▏')+'\n'+(a?'🌷':'○')+(b?'🌻':'○'),([n,a,b])=>n===3&&a&&b,3);
 trials.hamming=t=>pick(t('Mark only positions where these signals disagree.','標出兩個訊號不同的位置。'),['1','2','3','4','5','6'],[1,3,4],a=>'1 0 1 0 1 1\n1 1 1 1 0 1\n'+a.map(x=>x?'▲':'·').join(' ')+'  × '+sum(a));
 trials.range=t=>game(t('Remove two outliers to leave a range of 4.','移走兩個離群值，令極差等於 4。'),[1,6,7,10,19],a=>a.map(String),(a,i)=>a.length>3?a.filter((_,j)=>j!==i):a,a=>a.join('   ')+'\n↔ '+(Math.max(...a)-Math.min(...a)),a=>a.length===3&&a[2]-a[0]===4);
 trials.boyle=t=>dial(t('Compress a fixed amount of ideal gas at constant temperature until its pressure triples from 1 bar.','定溫壓縮固定分量的理想氣體，令壓強從 1 bar 變成三倍。'),6,['→ ←','← →'],[-1,1],8,n=>'┃'+dots(n,'▱')+'┃\n'+n+' L   '+(6/n).toFixed(2)+' bar',n=>n===2,1);
 trials.quadrats=t=>switches(t('Explore how plot choice affects the mean. Find three plots averaging four flowers.','探索選擇樣方如何影響平均值。找出平均每格四朵花的三個樣方。'),span(6).map(i=>'▦ '+(i+1)),a=>grid(a.map((v,i)=>v?[2,8,4,3,6,1][i]:'❀'),3)+'\nΣ '+sum(a.map((v,i)=>v*[2,8,4,3,6,1][i]))+' ÷ '+(sum(a)||'–'),a=>sum(a)===3&&sum(a.map((v,i)=>v*[2,8,4,3,6,1][i]))===12);
 const slots=[[1,3],[2,5],[3,4],[4,7],[6,8]];
 trials.scheduling=t=>switches(t('Book three visits without overlap. One may start as another ends.','安排三次互不重疊的參觀。上一次結束時可以立即開始。'),slots.map(x=>x.join('–')),a=>slots.map(([x,y],i)=>(a[i]?'◆ ':'· ')+' '.repeat(x)+dots(y-x,'━')).join('\n'),a=>sum(a)===3&&slots.filter((_,i)=>a[i]).every(([x],i,s)=>!i||x>=s[i-1][1]));
 trials.efficiency=t=>dial(t('Redirect wasted energy until 75% of the 40 J input does useful work.','減少能量損耗，讓輸入的 40 J 有 75% 用來做有用功。'),10,['−5 J','+5 J'],[-5,5],40,n=>'⚙ '+dots(n/5,'▰')+' '+n+' J\n♨ '+dots(8-n/5,'▱')+' '+(40-n)+' J',n=>n===30);
 trials.modulo=t=>game(t('Walk around a twelve-gate ring. Pass zero and land on gate 3.','在十二道門的圓環上前進，越過零再停在第 3 道門。'),8,['+4','+5'],(n,i)=>n+4+i,n=>'↻ '+Math.floor(n/12)+'\n'+n+' mod 12 = '+n%12,n=>n%12===3);
 trials.ions=t=>dial(t('A nucleus has 8 protons. Add or remove electrons to give it charge −2.','原子核有 8 個質子。增減電子，令電荷為 −2。'),8,['− e⁻','+ e⁻'],[-1,1],10,n=>'8 p⁺   '+n+' e⁻\n'+dots(n,'⊖')+'\n'+sign(8-n),n=>n===10,6);
 trials.density=t=>pair(t('Shape a cargo block of density 2 g/cm³ and mass above 5 g.','製作密度為 2 g/cm³、質量大於 5 g 的貨塊。'),[4,4],['g','cm³'],[10,6],([m,v])=>v?dots(v,'▣')+'\n'+m+' g / '+v+' cm³ = '+(m/v).toFixed(2):'—',([m,v])=>m>5&&m===v*2);
 trials.area=t=>switches(t('Lay five square tiles on the grid with exactly ten exposed edges.','在方格鋪五塊正方形磚，剛好露出十條邊。'),span(9).map(i=>String(i+1)),a=>grid(a.map(x=>x?'🟩':'⬛'),3)+'\nA '+sum(a)+'  P '+perimeter(a),a=>sum(a)===5&&perimeter(a)===10);
 function perimeter(a){return sum(a.map((x,i)=>x*(4-2*((i%3?a[i-1]:0)+(a[i-3]||0)))))}
 trials.osmosis=t=>dial(t('Only water crosses. Match concentrations on both sides by moving water towards the more concentrated sugar solution. Dots are equal amounts of sugar.','只有水可以通過。把水移向較濃的糖水，讓兩邊濃度相等。每點代表等量的糖。'),4,['💧 ←','💧 →'],[1,-1],5,n=>'● / '+n+' L    ┃    ●● / '+(6-n)+' L\n'+dots(n,'▧')+' ┃ '+dots(6-n,'▧'),n=>n===2,1);
 trials.spectra=t=>dial(t('Slide the two bright lines of a model spectrum under the matching star lines.','移動模擬光譜的兩條亮線，與星光的譜線對齊。'),0,['←','→'],[-1,1],6,n=>[4,n].map(x=>span(10).map(i=>i===x||i===x+3?'┃':'·').join(' ')).join('\n'),n=>n===4);
 trials.sets=t=>pick(t('Find the intersection of even numbers and factors of 12.','找出偶數與 12 的因數的交集。'),['1','2','3','4','6','8'],[1,3,4],a=>'A ∩ B\n{ '+[1,2,3,4,6,8].filter((_,i)=>a[i]).join(', ')+' }');
 trials.hydraulics=t=>dial(t('A 2 cm² piston pushes with 10 N. Resize the output piston to lift with 35 N in an ideal hydraulic system.','理想液壓系統中，面積 2 cm² 的活塞施力 10 N。調節輸出活塞面積，產生 35 N 的力。'),2,['−1 cm²','+1 cm²'],[-1,1],10,n=>'↓ 10 N   ↑ '+5*n+' N\n━━ ╰──╯ '+dots(n,'━')+'\n2 cm²   '+n+' cm²',n=>n===7,1);
 trials.isotopes=t=>dial(t('Keep six protons. Build carbon-14 by changing the neutron count.','保持六個質子，改變中子數目，組成碳–14。'),6,['− n','+ n'],[-1,1],9,n=>'6 p⁺ '+dots(n,'●')+'\nC – '+(6+n),n=>n===8,5);
 trials.mean=t=>game(t('Share 12 pearls equally. Tap a tray to move one pearl to the next tray.','平均分配 12 顆珍珠。輕按托盤，把一顆珍珠移到下一盤。'),[6,4,2],['A→B','B→C','C→A'],(a,i)=>a[i]?a.map((n,k)=>n+(k===(i+1)%3)-(k===i)):a,a=>a.map((v,i)=>'ABC'[i]+' '+dots(v,'●')).join('\n'),a=>a.every(v=>v===4),3);
 trials.speed=t=>game(t('Travel 12 km in 3 hours. Each leg takes an hour. Aim for an average of 4 km/h.','三小時走 12 公里，每段一小時，目標平均速率為每小時 4 公里。'),[],['2 km','3 km','7 km'],(a,i)=>[...a.slice(-2),[2,3,7][i]],a=>dots(sum(a),'─')+'⛵\n'+sum(a)+' km / '+a.length+' h',a=>a.length===3&&sum(a)===12,3);
 trials.dependencies=t=>sequence(t('Assemble a clock. Fit the axle before its wheel and the hands after the wheel. Close the case last.','組裝時鐘。先裝軸再裝輪，然後安裝指針，最後合上外殼。'),[t('Wheel','輪'),t('Case','外殼'),t('Axle','軸'),t('Hands','指針')],[2,0,3,1],a=>a.every((x,i)=>[2,0,3,1][i]===x)?'⚙ '+a.length+' / 4':'⚠',2);
 trials.diffusion=t=>game(t('Open the partition. Follow the average spread of dye through equal chambers until both sides match.','打開隔板，觀察染料在等大空間內的平均擴散趨勢，直至兩邊相同。'),[0,8],[t('Toggle gate','開關閘門'),t('Step','過一步')],([g,n],i)=>i?[g,g&&n>4?n-1:n]:[1-g,n],([g,n])=>dots(n,'•')+(g?' ↔ ':' ┃ ')+dots(8-n,'•'),a=>a[1]===4);
 trials.angles=t=>pair(t('Lock a triangle with one 65° corner. Make the other two add up correctly.','三角形的一角是 65°，調整其餘兩角使總和正確。'),[10,10],['A','B'],[18,18],([a,b])=>'△ 65°\n'+a*5+'° + '+b*5+'° + 65° = '+(a*5+b*5+65)+'°',([a,b])=>a+b===23);
 trials.reactions=t=>pair(t('Use whole H₂ and O₂ molecules to supply the atoms for four water molecules.','用完整的 H₂ 和 O₂ 分子湊足四個水分子的原子。'),[1,1],['H₂','O₂'],[6,6],([a,b])=>'H '+a*2+' / 8\nO '+b*2+' / 4',([a,b])=>a===4&&b===2);

 trials.runoff=t=>switches(t('A storm drops 12 units. Each planted plot absorbs two, each paved plot none. Plant enough to leave four units of runoff.','雨量為 12 單位。每塊綠地吸收兩單位，硬地不吸水。種植至徑流剩四單位。'),['A','B','C','D','E','F'],a=>grid(a.map(v=>v?'🌿':'◻'),3)+'\n🌧 → '+(12-2*sum(a)),a=>sum(a)===4);
 trials.carry=t=>switches(t('Add 101 and 110 in binary. Light the output bits, including the carry.','把二進制 101 和 110 相加，點亮結果各位，包括進位。'),['8','4','2','1'],a=>'101 + 110\n'+a.join(' ')+'₂',a=>a.join('')==='1011',4);
 trials.pendulum=t=>dial(t('Double a short pendulum’s period by changing length. Small swings only.','改變擺長，令單擺週期變成兩倍。只考慮小幅擺動。'),1,['−1','+1'],[-1,1],6,n=>'⚓'+dots(n,'─')+'●\nL × '+n+'   T × '+Math.sqrt(n).toFixed(2),n=>n===4,1);
 trials.rotation=t=>game(t('Rotate the mosaic until its missing corner is at bottom left.','旋轉拼圖，把缺角移到左下方。'),0,['↶ 90°','↷ 90°'],(n,i)=>(n+(i?1:3))%4,n=>grid(span(4).map(i=>[1,3,2,0][n]===i?'⬛':'🟧'),2),n=>n===2);
 trials.substances=t=>pick(t('Collect pure compounds only. A dot separates different particles.','只選純化合物。圓點分隔不同粒子。'),['O₂','CO₂','H₂·O₂','H₂O','He','N₂·CO₂'],[1,3],a=>t('Cabinet ','櫃內 ')+dots(sum(a),'⚗'));
 trials.dna=t=>cycle(t('Repair the matching DNA strand. Pair A with T and C with G.','修補對應的 DNA 鏈。A 配 T，C 配 G。'),['A','C','T','G'],['–','A','C','G','T'],a=>'A C T G\n'+a.map((v,i)=>v===[4,3,1,2][i]?'║':'·').join(' ')+'\n'+a.map(v=>'·ACGT'[v]).join(' '),a=>a.join('')==='4312',2);
 trials.pressure=t=>switches(t('Lower a 24 N load onto pads of 1 m² each. Spread it evenly to make 6 Pa.','把 24 N 的重物平均放在每塊 1 平方米的墊上，產生 6 Pa 壓強。'),['A','B','C','D','E'],a=>'↓ 24 N\n'+a.map(x=>x?'▰':'▱').join(' ')+ '\n'+(sum(a)?24/sum(a)+' Pa':'—'),a=>sum(a)===4);
 trials.median=t=>game(t('Remove the smallest, then the largest. Repeat until the median remains.','依次移走最小值、最大值，重複至剩下中位數。'),[7,1,9,4,6],a=>a.map(String),(a,i)=>a[i]===(a.length%2?Math.min(...a):Math.max(...a))?a.filter((_,j)=>j!==i):a,a=>a.slice().sort((x,y)=>x-y).join(' · ')+'\n'+(a.length===1?'◆':a.length%2?t('Smallest?','最小值？'):t('Largest?','最大值？')),a=>a.length===1&&a[0]===6);
 trials.mapscale=t=>game(t('Make a 14 km trail. Each centimetre on this map represents 2 km.','在地圖畫出 14 公里的路線。每厘米代表 2 公里。'),0,['+1 cm','+3 cm','−2 cm'],(n,i)=>clamp(n+[1,3,-2][i],10),n=>'⚑'+dots(n,'━')+'🧭\n'+n+' cm  ↔  '+n*2+' km',n=>n===7,3);
 trials.pixels=t=>switches(t('Paint the one-bit stamp 101 / 010 / 101. One means lit.','畫出單位元圖章 101／010／101。1 代表亮起。'),span(9).map(i=>String(i+1)),a=>grid(a.map(x=>x?'🟨':'⬛'),3),a=>a.join('')==='101010101');
 trials.bells=t=>game(t('One bell rings every 4 minutes and one every 6. Stop at the first shared ring after zero.','兩個鐘分別每 4 和 6 分鐘響一次。在零分後首次同響時停下。'),0,['+1 min','+4 min','+6 min'],(n,i)=>n+[1,4,6][i],n=>n+' min\n4 '+(n%4?'·':'🔔')+'   6 '+(n%6?'·':'🔔'),n=>n===12,3);
 trials.ph=t=>sequence(t('Hang three virtual lanterns from most acidic to most alkaline at 25 °C.','在 25 °C 下，按酸性最強至鹼性最強排列三盞虛擬燈籠。'),['pH 7','pH 11','pH 3'],[2,0,1],a=>a.map(i=>['🟢','🔵','🟠'][i]).join(' '));
 trials.inheritance=t=>cycle(t('Cross Pp with pp. Match the two offspring boxes to P and p from the first parent.','Pp 與 pp 配對。根據第一親本提供的 P 和 p 填上兩個後代組合。'),['P × p','p × p'],['?','PP','Pp','pp'],a=>a.map(i=>['？','🟣','🟣','⚪'][i]).join(' '),a=>a.join('')==='23',2);
 trials.primes=t=>pick(t('Sieve out all composite numbers. Leave only primes on the stone.','篩去所有合數，令石板上只剩質數。'),span(9).map(i=>String(i+2)),[2,4,6,7,8],a=>grid(a.map((x,i)=>x?'·':i+2),3));
 trials.springs=t=>game(t('Hang weights on an ideal spring. Reach 6 cm of stretch at 2 N per centimetre.','在理想彈簧掛上重物。每 2 N 伸長一厘米，目標伸長六厘米。'),0,['+2 N','+6 N','−4 N'],(n,i)=>clamp(n+[2,6,-4][i],18),n=>'┃'+dots(n/2,'∿')+'▣\n'+n+' N   '+n/2+' cm',n=>n===12,3);
 trials.queue=t=>game(t('Serve two waiting animals in arrival order, then leave the owl at the front.','依到達次序接載兩隻動物，留下貓頭鷹排第一。'),['🦊','🐇'],[t('Owl joins','貓頭鷹加入'),t('Board first','首位上船')],(a,i)=>i?a.slice(1):a.includes('🦉')?a:[...a,'🦉'],a=>'⛵ ← '+a.join(' '),a=>a.join('')==='🦉');
 trials.garden=t=>pair(t('Fence a rectangle with 14 metres of fencing and enclose 12 m².','用 14 米圍欄圍出 12 平方米的長方形花園。'),[1,1],['↔','↕'],[6,6],([x,y])=>span(y).map(()=>dots(x,'✿')).join('\n')+'\n'+2*(x+y)+' m · '+x*y+' m²',([x,y])=>x+y===7&&x*y===12);
 trials.dawn=t=>game(t('Spin Earth in quarter turns. Start at noon, pass midnight and stop at sunrise in this equal-day model.','每次轉動地球四分之一圈。從正午經過午夜，到日出時停下。模型假設晝夜等長。'),0,['↻ ¼','↻ ½'],(n,i)=>(n+i+1)%4,n=>['☀ 12:00','🌇 18:00','🌌 00:00','🌅 06:00'][n],n=>n===3);
 trials.ink=t=>dial(t('Move the paper solvent front to 8 cm. A spot travels half as far. Read both distances.','把紙上的溶劑前沿移到 8 厘米，色點只走一半。比較兩個距離。'),0,['+2 cm','+6 cm'],[2,6],12,n=>dots(n,'─')+'┃ '+n+' cm\n'+dots(n/2,'─')+'● '+n/2+' cm',n=>n===8);
 trials.xor=t=>switches(t('Use XOR switches to turn 1010 into 0111. A lit switch flips its bit.','用 XOR 開關把 1010 變成 0111。亮起的開關會反轉對應位元。'),['1','2','3','4'],a=>'1010 ⊕ '+a.join('')+'\n'+a.map((v,i)=>v^((i+1)%2)).join(''),a=>a.join('')==='1101',4);
 trials.caravan=t=>dial(t('Divide 12 rubies and 18 sapphires into the greatest possible number of identical bags.','把 12 顆紅寶石和 18 顆藍寶石分成最多個內容相同的袋子。'),1,['− 👜','+ 👜'],[-1,1],12,n=>'👜 × '+n+'\n'+t('Left over','剩餘')+'  🔴 '+12%n+'  🔵 '+18%n,n=>n===6,1);
 trials.ramp=t=>dial(t('Raise a 24 N load by 1 m. Extend the frictionless ramp until only 6 N is needed parallel to it at steady speed.','把 24 N 重物升高 1 米。延長無摩擦斜面，使沿斜面勻速推動只需 6 N。'),1,['−1 m','+1 m'],[-1,1],8,n=>'▣ '+dots(n,'▰')+' ↗\n'+n+' m   '+(24/n).toFixed(1)+' N',n=>n===4,1);
 trials.butterfly=t=>sequence(t('Rebuild the butterfly life cycle starting with the egg.','由卵開始，重組蝴蝶生命週期。'),['🦋',t('Pupa','蛹'),'🥚','🐛'],[2,3,1,0],a=>'↻ '+a.length+' / 4',2);
 trials.echo=t=>dial(t('Place a cliff so the echo returns in one second. Sound travels 340 metres per second here.','移動山壁，令回聲一秒後返回。此處音速為每秒 340 米。'),100,['−10 m','+10 m','+50 m'],[-10,10,50],300,n=>'📣'+dots(n/30|0,'↔')+'┃\n'+n+' m   '+(2*n/340).toFixed(2)+' s',n=>n===170,10);
 trials.dilution=t=>dial(t('Keep 12 g of dissolved colour. Add water to reach 3 g/L. Assume volumes add.','保留 12 克已溶解的色素，加水至每公升 3 克。假設體積可以相加。'),1,['+1 L','+2 L'],[1,2],6,n=>dots(n,'💧')+'\n12 g / '+n+' L = '+(12/n).toFixed(1)+' g/L',n=>n===4,1);
 trials.stack=t=>game(t('Uncover the key by popping crates. Keep the key and put a star on top.','從頂部移走箱子露出鑰匙。保留鑰匙，再放一顆星在頂部。'),['🔑','▣','▣'],[t('Pop','移走頂層'),t('Push ★','放上星星')],(a,i)=>i?[...a,'★'].slice(0,5):a.slice(0,-1),a=>[...a].reverse().join('\n')+'\n━━━',a=>a.join('')==='🔑★');
 trials.coordinates=t=>game(t('Guide the compass to (3, 2). Start at the lower left.','從左下方出發，把指南針移至 (3, 2)。'),[0,0],['←','→','↓','↑'],([x,y],i)=>[clamp(x+[ -1,1,0,0][i],3),clamp(y+[0,0,-1,1][i],3)],([x,y])=>grid(span(16).map(i=>i===(3-y)*4+x?'◉':i===7?'★':'·'),4)+'\n('+x+', '+y+')',([x,y])=>x===3&&y===2,2);
 trials.magnets=t=>game(t('Flip the two magnets so the facing poles repel. Make both facing ends north.','翻轉磁鐵，使相對的兩端都是北極，互相排斥。'),[0,0],['↻ A','↻ B'],flip,([a,b])=>(a?'SN':'NS')+(a===b?' ← → ':' → ← ')+(b?'NS':'SN'),a=>sum(a)===2);
 trials.measures=t=>switches(t('Join three whole metre rods to make the perimeter of a square of area 9 m².','選三根量棒接起來，量出面積為 9 平方米的正方形周長。'),['1 m','3 m','4 m','5 m','7 m'],a=>dots(sum(a.map((x,i)=>x*[1,3,4,5,7][i])),'▏')+'\n'+sum(a.map((x,i)=>x*[1,3,4,5,7][i]))+' m',a=>sum(a)===3&&sum(a.map((x,i)=>x*[1,3,4,5,7][i]))===12);
 trials.keys=t=>game(t('Follow the guide for a six-legged visitor with wings. Start by counting legs.','為有六條腿和翅膀的訪客查閱檢索表。先數腿。'),0,n=>n===1?[t('Wings','有翅'),t('No wings','無翅')]:['8','6'],(n,i)=>n===1?(i?0:2):i,n=>['🔍 6 ? 8',t('Wings?','有翅嗎？'),'🦋'][n],n=>n===2);

 trials.atoms=t=>pick(t('Use exactly four H atoms and two O atoms. Choose groups without losing atoms.','剛好用完四個 H 原子和兩個 O 原子。選擇原子組合，不可遺失原子。'),['H₂','O₂','H₂O','H₂O₂'],[0,3],a=>'H '+(sum(a)*2-2*a[1])+' / 4\nO '+(2*a[1]+a[2]+2*a[3])+' / 2',2);
 trials.packets=t=>game(t('Send packets 1–3. Packet 2 is lost on its first trip. Resend the missing number.','寄出封包 1 至 3。封包 2 第一次會丟失，請重寄缺少的編號。'),[0,0,0],['✉ 1','✉ 2','✉ 3'],(a,i)=>a.map((v,j)=>i===j?(i===1&&!v?-1:1):v),a=>a.map((v,i)=>i+1+(v<0?' ×':v?' ✓':' ·')).join('   '),a=>sum(a)===3,3);
 trials.reflection=t=>switches(t('Mirror the lit squares across the vertical line. Choose the right-hand tiles in row order.','沿垂直軸反射亮格。右方按鈕按行排列。'),['1','2','3','4','5','6'],a=>[0,1,2].map(i=>['◆·','◆◆','·◆'][i]+' ┃ '+a.slice(2*i,2*i+2).map(x=>x?'◆':'·').join('')).join('\n'),a=>a.join('')==='011110',2);
 trials.insulation=t=>cycle(t('Test two jackets fairly. Tap to cycle between levels I and II. Match temperatures and vary jacket thickness.','輕按切換 I 和 II 級。設定相同起始溫度和不同外套厚度，公平測試隔熱效果。'),['A °C','B °C','A 🧥','B 🧥'],['–','I','II'],a=>[0,1].map(i=>'AB'[i]+' '+['?',40,60][a[i]]+' °C '+['?',t('thin','薄'),t('thick','厚')][a[i+2]]).join('\n'),a=>a.every(Boolean)&&a[0]===a[1]&&a[2]!==a[3],2);
 trials.probability=t=>game(t('Build a bag with a 3 in 4 chance of red on a uniform draw.','裝一袋珠子，等機會抽一顆時，抽到紅色的機會是四分之三。'),[],['🔴','🔵'],(a,i)=>[...a.slice(-3),i],a=>a.map(i=>i?'🔵':'🔴').join('')+'\nP(🔴) = '+(a.length?a.length-sum(a)+' / '+a.length:'—'),a=>a.length===4&&sum(a)===1);
 trials.strata=t=>sequence(t('Rebuild undisturbed layers oldest first. Clay lies above sand and below ash.','由最古老開始重疊未受擾動的地層。黏土在沙之上、火山灰之下。'),[t('Ash','火山灰'),t('Sand','沙'),t('Clay','黏土')],[1,2,0],a=>[...a].reverse().map(i=>['▓▓▓▓','░░░░','▒▒▒▒'][i]).join('\n'));
 trials.pulleys=t=>dial(t('Choose supporting rope segments to hold 120 N with a 30 N pull in an ideal pulley system.','選擇承重繩段的數目，在理想滑輪系統中以 30 N 拉力承托 120 N。'),1,['−1','+1'],[-1,1],6,n=>dots(n,'║ ')+'\n▣ 120 N\n↑ '+120/n+' N',n=>n===4,1);
 trials.moonphases=t=>game(t('Advance from new Moon to the first waning gibbous phase. Each step is one eighth of a cycle.','從新月前進至滿月後的虧凸月。每步為週期的八分之一。'),0,['+⅛','+¼'],(n,i)=>(n+1+i)%8,n=>['🌑','🌒','🌓','🌔','🌕','🌖','🌗','🌘'][n]+'  '+n+' / 8',n=>n===5);
 trials.compression=t=>game(t('Decode 3A 1B 2A by stamping whole runs.','以整組連續字母解開 3A 1B 2A。'),'', ['AA','B','AAA'],(s,i)=>(s+['AA','B','AAA'][i]).slice(-6),s=>s.padEnd(6,'·').split('').join(' '),s=>s==='AAABAA',3);
 trials.solutions=t=>game(t('A cup dissolves up to 5 scoops here. Leave two scoops undissolved.','這杯水最多溶解五匙。讓兩匙留在杯底未溶解。'),0,['+1','+3'],(n,i)=>Math.min(10,n+1+2*i),n=>'💧 '+dots(Math.min(5,n),'•')+'\n▔ '+dots(Math.max(0,n-5),'◆'),n=>n===7);
 trials.fractions=t=>switches(t('Shade a strip of eight panes to match three quarters.','在八格窗上塗色，表示四分之三。'),span(8).map(i=>String(i+1)),a=>'▰▰▰▱\n'+a.map(x=>x?'▮':'▯').join('')+'\n'+sum(a)+' / 8',a=>sum(a)===6,4);
 trials.pollination=t=>game(t('Visit a flower to pick up pollen. Deliver it to a different flower of the same kind.','先採集花粉，再把它送到同種的另一朵花。'),[-1,0],['🌸 A','🌻 B','🌸 C'],([n],i)=>[i,+(n>=0&&n!==i&&n%2===i%2)],([n])=>'🐝 '+(n<0?'…':['🌸 A','🌻 B','🌸 C'][n]+' •'),a=>!!a[1],3);
 trials.buoyancy=t=>dial(t('Unload a sealed 5 L float until it floats partly above fresh water. Use 1 kg/L for water.','密封浮筒體積為 5 公升。卸貨至浮筒部分露出水面。淡水密度取每公升 1 公斤。'),8,['−1 kg','+1 kg'],[-1,1],10,n=>n+' kg / 5 L\n'+(n>5?'≈≈≈≈\n▣':n===5?'≈≈≈≈\n◈':'▣\n≈≈≈≈'),n=>n<5,1);
 trials.foodchains=t=>sequence(t('Trace energy from grass through a grasshopper and frog to a snake.','追蹤能量由草經蚱蜢和青蛙傳到蛇的路徑。'),['🐸','🐍','🌱','🦗'],[2,3,0,1],a=>'☀ '+dots(a.length,'→'),2);
 trials.gears=t=>game(t('Drive a 12-tooth wheel at 6 rpm. Make the output turn at 3 rpm in the same direction.','用每分鐘 6 轉的 12 齒輪帶動輸出輪。令輸出輪同向每分鐘轉 3 圈。'),[0,0],[t('Swap wheel','換齒輪'),t('Toggle idler','增減惰輪')],([n,g],i)=>i?[n,1-g]:[(n+1)%3,g],([n,g])=>'12 ⚙ '+(g?'⚙ ':'')+'⚙ '+[12,18,24][n]+'\n↻ 6  '+(g?'↻':'↺')+' '+[6,4,3][n]+' rpm',([n,g])=>n===2&&g===1);
 trials.shadows=t=>dial(t('Move an object between a point lamp and a screen 6 m away. Make its shadow twice as tall.','點光源與屏幕相距 6 米。移動物件，令影子高度是物件兩倍。'),1,['←','→'],[-1,1],5,n=>'☀'+dots(n,'─')+'▮'+dots(6-n,'─')+'┃\n'+n+' m   × '+(6/n).toFixed(1),n=>n===3,1);
 trials.light=t=>switches(t('Mix coloured light on the wall to make cyan.','混合色光，令牆面呈青色。'),['🔴 R','🟢 G','🔵 B'],a=>['⬛','🟥','🟩','🟨','🟦','🟪','🩵','⬜'][a[0]+2*a[1]+4*a[2]]+'  RGB '+a.join(''),a=>a.join('')==='011');
 trials.water=t=>game(t('Start with ice and travel through liquid and gas, then return to ice.','由冰開始，經液態和氣態，再回到冰。'),[0,0],[t('Heat','加熱'),t('Cool','冷卻')],([x,y],i)=>{let n=clamp(x+(i?-1:1),2);return [n,Math.max(n,y)]},([x,y])=>['🧊','💧','♨'][x]+'  '+(y===2?'↩':'→'),([x,y])=>!x&&y===2);
 trials.circuits=t=>switches(t('Close the main switch A and light only the C branch.','閉合總開關 A，只點亮支路 C。'),['A','B','C'],([a,b,c])=>'🔋 '+(a?'━━':'╱')+'┳ B '+(a&&b?'💡':'○')+'\n       ┗ C '+(a&&c?'💡':'○'),a=>a.join('')==='101');
 trials.seeds=t=>game(t('Test light alone. Give both pots the same water and only one pot light.','只測試光照。兩盆水量相同，只讓其中一盆有光。'),[0,0,0,0],['A 💧','B 💧','A ☀','B ☀'],flip,a=>[0,1].map(i=>'AB'[i]+' 🪴 '+(a[i]?'💧':'–')+(a[i+2]?'☀':'–')).join('\n'),a=>a[0]&&a[1]&&a[2]!==a[3]);
 trials.mixtures=t=>sequence(t('In a virtual mixture remove iron, then sand, then recover salt from the water. Choose the tools in order.','虛擬混合物中先去除鐵，再去沙，最後取回水中的鹽。依次選工具。'),[t('Filter','過濾'),t('Evaporate','蒸發'),t('Magnet','磁鐵')],[2,0,1],a=>['● ▦ ◇ 💧','▦ ◇ 💧','◇ 💧','◇'][a.findIndex((v,i)=>v!==[2,0,1][i])<0?a.length:0]);
 trials.levers=t=>pair(t('Balance 6 N at 2 m from the pivot. Set the other force and its distance.','支點一側 2 米處有 6 N 的力。調整另一側的力和距離，令槓桿平衡。'),[2,2],['N','m'],[6,6],([x,y])=>'12 '+(x*y===12?'━▲━':x*y<12?'╱▲╱':'╲▲╲')+' '+x*y+' N·m\n'+x+' N × '+y+' m',([x,y])=>x*y===12);
 trials.hash=t=>cycle(t('Make the two toy digit sums equal using different digits on each side.','兩邊用不同的數字組合，令兩組數字的和相等。'),['A₁','A₂','B₁','B₂'],[0,1,2,3],([a,b,c,d])=>a+' + '+b+' → '+(a+b)+'\n'+c+' + '+d+' → '+(c+d),([a,b,c,d])=>a+b===c+d&&a!==c&&a!==d,2);
 trials.cipher=t=>dial(t('Rotate the letter wheel to read the animal hidden in IRA.','轉動字母輪，讀出藏在 IRA 的動物名稱。'),0,['↶','↷'],[-1,1],13,n=>'IRA → '+[8,17,0].map(i=>String.fromCharCode(65+(i+n+26)%26)).join(''),n=>n===-3,-12);
 trials.binary=t=>switches(t('Light four place-value lamps to display thirteen.','調整四盞位值燈，表示十三。'),['8','4','2','1'],a=>a.map(x=>x?'💡':'○').join('')+'\n'+parseInt(a.join(''),2),a=>a.join('')==='1101',4);
 trials.mist=t=>game(t('Search 15 caves by probing the middle. Follow the arrows to find the lantern.','每次搜尋中間的洞穴，按箭頭提示在 15 個洞穴中找到提燈。'),[1,15,''],([l,h])=>[String(l),String((l+h)>>1),String(h)],([l,h],i)=>{const x=[l,(l+h)>>1,h][i];return x===11?[11,11,'🏮']:x<11?[x+1,h,'→']:[l,x-1,'←']},([l,h,s])=>l+' '+dots(h-l+1,'▏')+' '+h+' '+s,a=>a[2]==='🏮',3);
 trials.logic=t=>game(t('Open the gate with (A OR B) AND NOT C. Start by disabling the guard C.','以 (A 或 B) 且非 C 開門。先關掉守衛 C。'),[0,0,1],a=>['A','B','C'].map((x,i)=>x+' '+a[i]),flip,([a,b,c])=>'('+a+' ∨ '+b+') ∧ ¬'+c+' '+((a||b)&&!c?'🔓':'🔒'),([a,b,c])=>(a||b)&&!c);
 trials.fox=t=>game(t('Program the fox to move exactly seven steps using a repeated stride and one final step.','設定狐狸重複跳躍，再走最後一步，一共走七步。'),[1,1,0],[t('Stride','步幅'),t('Repeat','次數'),t('Run','執行')],([a,b],i)=>[i?a:a%3+1,i===1?b%4+1:b,+!!(i===2)],([a,b,r])=>a+' × '+b+' + 1\n'+dots(r?a*b+1:0,'·')+'🦊',([a,b,r])=>r&&a*b===6,3);
 trials.balance=t=>game(t('Solve 2x + 4 = 12. Remove equal amounts from both sides, then halve.','解 2x + 4 = 12。兩邊減去相同數量，再除以二。'),[2,4,12],['−2','÷2'],(a,i)=>i?(a[0]===2?a.map(n=>n/2):a):a[1]>=2?[a[0],a[1]-2,a[2]-2]:a,([x,n,b])=>x+'x '+sign(n)+' = '+b,([x,n,b])=>x===1&&!n&&b===4);
 trials.sort=t=>game(t('Sort the carriages from lightest to heaviest by swapping neighbours.','交換相鄰車廂，從輕到重排序。'),[3,1,4,2],['1↔2','2↔3','3↔4'],(a,i)=>a.map((n,k)=>k===i?a[k+1]:k===i+1?a[k-1]:n),a=>'🚂 '+a.join(' ─ '),a=>a.join('')==='1234',3);
 trials.signal=t=>game(t('Repair the last parity lamp so each row has an even number of lights.','修復每列最後一盞檢查燈，使每橫列亮燈數目為偶數。'),[0,0,0],['A','B','C'],flip,a=>['101','111','001'].map((v,i)=>'ABC'[i]+' '+(v+a[i]).split('').map(x=>x==='1'?'●':'○').join(' ')).join('\n'),a=>a.join('')==='011',3);
 trials.maze=t=>game(t('Reach D from A in at most 5 steps. Pick a road by its cost.','從 A 到 D 最多走 5 步。按路程選路。'),['A',0],([p])=>({A:['B · 2','C · 4'],B:['C · 1','D · 5'],C:['D · 2'],D:[t('Return','返回')]})[p],([p,n],i)=>({A:[['B',2],['C',4]],B:[['C',n+1],['D',n+5]],C:[['D',n+2]],D:[['A',0]]})[p][i],([p,n])=>'A ─2─ B ─5─ D\nA ─4─ C ─2─ D\nB ─1─ C\n⚑ '+p+' · '+n,([p,n])=>p==='D'&&n<=5);
 window.OrionTrials=trials;
})();
