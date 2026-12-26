/* Post-play discoveries: no answers before completion, no external video or storage. */
(() => {
  'use strict';
  const lessons = {
    lightyears: {"title": ["Looking back in time", "回望過去"], "steps": [["1 ly", "A light-year measures distance. Light travels that far in one year in a vacuum.", "光年是距離單位，表示光在真空中一年走過的距離。"], ["★ →", "Light from a star ten light-years away takes ten years to arrive.", "十光年外的星光要走十年才能到達。"], ["↔", "A mirror ten light-years away gives a twenty-year round trip.", "鏡子在十光年外，光來回一趟就要二十年。"]], "takeaway": ["We see distant stars as they were when their light left.", "我們看到的是遙遠恆星發出光線時的模樣。"], "question": ["If two stars flash together, which flash arrives first?", "兩顆恆星同時閃光，哪一顆的光先到達？"]},
    sleigh: {"title": ["The knapsack problem", "背包問題"], "steps": [["5 kg", "A 5 kg parcel gives eight stars. It fills a 5 kg sleigh.", "一件五公斤的禮物有八顆星，剛好達到五公斤的限重。"], ["3 + 2", "Two smaller parcels weigh the same together and give six plus four stars.", "兩件較小的禮物合共也是五公斤，分別有六顆和四顆星。"], ["10 > 8", "The pair wins. The biggest single prize can block a better combination.", "兩件合起來更好。先選星星最多的一件，有時會錯過更好的組合。"]], "takeaway": ["For each parcel, try packing it or leaving it behind. Compare the totals of all loads that fit.", "每件禮物都可以選擇裝上或留下。比較所有沒有超重的組合的星星總數。"], "question": ["Could two different loads earn the same best score?", "兩個不同組合可以同時得到最高分嗎？"]},
    pitch: {"title": ["Pitch and frequency", "音高與頻率"], "steps": [["Hz", "Frequency counts cycles per second. A 300 Hz tone repeats 300 times each second.", "頻率是每秒的週期數。三百赫茲的純音每秒重複三百次。"], ["300 → 600", "Double the frequency to go up one octave.", "頻率加倍，音高上升一個八度。"], ["600 → 300", "Halve the frequency to go down one octave.", "頻率減半，音高下降一個八度。"]], "takeaway": ["A higher pure tone fits more cycles into the same time.", "在相同時間內，音調較高的純音有較多週期。"], "question": ["What frequency is one octave above 400 Hz?", "比四百赫茲高一個八度的音，頻率是多少？"]},
    reefs: {"title": ["Two ways to compare reefs", "比較珊瑚礁的兩種方法"], "steps": [["● ● ▲", "Species richness counts different species. Here we see two.", "物種豐富度是物種的數目。這裏有兩種。"], ["● ● ▲ ▲", "Evenness describes how similar the counts are. Here they are equal.", "均勻度反映各物種的個體數目有多接近。這裏兩種的數目相同。"], ["● ● ● ▲", "We still see two species, but one is more common.", "這裏仍有兩種，但其中一種較常見。"]], "takeaway": ["Two surveys can have the same richness and different evenness. We looked for perfect equality.", "兩份紀錄的物種豐富度可以相同，均勻度卻不同。遊戲中我們尋找數量完全相等的例子。"], "question": ["Which is more even, 6 and 6 or 10 and 2?", "哪一組較均勻，六條和六條，還是十條和兩條？"]},
    bridges: {"title": ["Backup routes", "後備路線"], "steps": [["A—B", "A single link can be the only way across.", "一條連線可能是唯一的通道。"], ["△", "On a loop, the fox can go around a closed bridge.", "有了環路，狐狸便能繞過封閉的橋。"], ["↻", "Test each bridge separately, even the new ones.", "逐一測試每座橋，新橋也要測試。"]], "takeaway": ["A backup route keeps the network connected. This model assumes two-way travel and just one closure at a time.", "後備路線能讓網絡保持連通。模型假設每座橋均可雙向通行，每次只封閉一座橋。"], "question": ["What could happen if two bridges on the same loop closed together?", "如果同一環路上有兩座橋同時封閉，會怎樣？"]},
    salts: {"title": ["A neutral ratio", "電荷平衡的比例"], "steps": [["+2", "One magnesium ion carries two positive units.", "一個鎂離子帶兩個單位的正電荷。"], ["−1 −1", "Two chloride ions supply two negative units.", "兩個氯離子合共帶兩個單位的負電荷。"], ["MgCl₂", "The charges cancel. The smallest ratio is one to two.", "正負電荷抵銷，最簡整數比是一比二。"]], "takeaway": ["The formula shows the simplest ratio of ions in the crystal. A missing subscript means one.", "化學式表示晶體中離子的最簡整數比。沒有下標數字就表示一。"], "question": ["Why do two magnesium ions and four chloride ions still give MgCl₂?", "為甚麼兩個鎂離子和四個氯離子的組合仍寫成 MgCl₂？"]},
    volume: {"title": ["Volume in layers", "逐層計算體積"], "steps": [["1³", "A cube with edges one unit long takes up one cubic unit.", "每條邊長一個單位的正方體，體積是一個立方單位。"], ["3 × 2", "Three rows of two cubes make six cubes in a layer.", "每行兩個方塊，三行合共六個，排成一層。"], ["6 × 4", "Four full layers of six cubes fill 24 cubic units.", "每層六個方塊，四層填滿二十四個立方單位。"]], "takeaway": ["For a rectangular box, multiply inside length by width by height to find the space inside.", "長方體箱子的內部體積等於內部的長乘闊乘高。"], "question": ["Can a box with just two layers also fit exactly 24 cubes?", "只有兩層的箱子也可以剛好裝下二十四個方塊嗎？"]},
    seismic: {"title": ["Racing waves", "地震波賽跑"], "steps": [["P →", "Both waves start together. P travels faster.", "兩種波同時出發，P 波跑得較快。"], ["P · S", "Near the source, S arrives soon after P.", "靠近震源時，P 波到達後不久，S 波也到了。"], ["P · · · S", "Over a longer trip, the slower wave falls further behind.", "路程越長，較慢的波就落後得越多。"]], "takeaway": ["The S arrival time minus the P arrival time gives a clue to distance, but one gap alone gives no direction.", "S 波到達時間減去 P 波到達時間，有助估計距離。單靠一個時間差無法判斷方向。"], "question": ["If both readings increase by five seconds, does the gap change?", "如果兩個讀數都增加五秒，時間差會改變嗎？"]},
    colouring: {"title": ["Colouring a graph", "為圖着色"], "steps": [["●", "Each lantern is a vertex, a point on a graph.", "每盞燈籠代表圖上的一個頂點。"], ["●—●", "A cord is an edge. Its ends must have different colours.", "每條繩代表一條邊。兩端的頂點要用不同顏色。"], ["△", "In a triangle each vertex touches both others by an edge. You need three colours!", "三角形的每個頂點都跟另外兩點直接相連，所以要用三種顏色！"]], "takeaway": ["Vertices with no edge between them can share a colour. This rule also helps plan timetables.", "沒有邊直接相連的頂點可以同色。這條規則也能幫忙編排時間表。"], "question": ["If three clubs share one member, can they meet in just two time slots without a clash?", "如果有一位同學參加了三個學會，只用兩個時段可以讓他出席全部聚會嗎？"]},
    transit: {"title": ["A planet’s rhythm", "行星的節奏"], "steps": [["☀ → ◉", "A planet crossing in front of a star blocks some of its light. We call this a transit.", "行星經過恆星前方時會擋住部分星光，這叫凌日。"], ["2 → 7 → 12", "For example, dips on days 2, 7 and 12 are five days apart. One orbit takes five days.", "例如第 2、7、12 天變暗，每次相隔五天。公轉一圈需時五天。"], ["12 + 5 = 17", "The next transit should fall on day 17, even if clouds hide it.", "即使有雲遮擋，下次凌日仍預計在第 17 天發生。"]], "takeaway": ["With one regularly transiting planet, the gap between consecutive transits gives its orbital period. Real stars can dim for other reasons too.", "若只有一顆規律凌日的行星，連續兩次凌日的時間間隔就是公轉週期。真實恆星也會因其他原因變暗。"], "question": ["If you missed one transit, how many orbits passed between the two you saw?", "如果漏看了一次凌日，兩次觀測之間行星公轉了幾圈？"]},
    recapture: {"title": ["A glimpse of the hidden population", "從樣本看隱藏種群"], "steps": [["✦ → ✦ ○", "First, a sample is marked and returned. In the model, those individuals mix back into the population.", "首先標記一批樣本並放回。在模型中，牠們重新混入種群。"], ["4 / 12 ≈ 10 / 30", "Example: 10 were marked. A second sample has 4 marked out of 12. The estimated whole population is 30.", "例子：首次標記 10 隻，第二次樣本 12 隻中有 4 隻已標記，估計整個種群為 30 隻。"], ["≈ ≠ =", "The sample proportion guides an estimate, not a guaranteed census. Real samples vary.", "樣本比例提供估算，不能保證等於完整點算。真實樣本會有變異。"]], "takeaway": ["The simple mark–recapture estimate uses first marked count × second sample size ÷ marked recaptures. It assumes a closed, well-mixed population, equal capture chances and lasting, harmless marks. Estimates can be uncertain or biased.", "簡單的標記重捕估算使用：首次標記數 × 第二次樣本總數 ÷ 重捕標記數。假設種群封閉、充分混合、捕獲機會相同，且標記持久、無影響。估算可能有不確定性或偏差。"], "question": ["With the same first marked count and second sample size, what happens to the estimate if fewer marked individuals are seen again?", "首次標記數和第二次樣本總數相同時，若再次見到的標記個體較少，估算會怎樣？"]},
    mode: {"title": ["The most frequent voice", "出現最多的聲音"], "steps": [["A · B · A", "Count each category. The type that appears most often is a mode.", "點算每一類，出現最多的類型就是眾數。"], ["A A B B C", "Example: A and B each appear twice; C appears once. Both A and B are modes.", "例子：A 和 B 各出現兩次，C 出現一次。A 和 B 都是眾數。"], ["A A B = B A A", "Reordering the record changes no counts, so its modes stay the same.", "重新排列紀錄不會改變次數，所以眾數不變。"]], "takeaway": ["A mode describes the most frequent value or category, not the largest label or an arithmetic average. Include every category tied for the highest frequency. Our shell codes are invented categories, not species.", "眾數描述出現最多的數值或類別，不是最大的標籤或算術平均數。所有並列最高次數的類別都要包括。貝殼代碼是虛構類別，不是物種。"], "question": ["In A, A, B, B, C, add one C. Which categories now tie for the highest count?", "在 A、A、B、B、C 中加入一個 C，現在有哪些類別並列最多？"]},
    ohm: {"title": ["Resistance and current", "電阻與電流"], "steps": [["Ω ↑ · A ↓", "At fixed voltage, increasing resistance reduces the current in our ideal resistor.", "固定電壓下，增加電阻會減少理想電阻中的電流。"], ["V = I × R", "Example: 12 V across 6 Ω gives 2 A. At 24 V, 12 Ω is needed to keep 2 A.", "例子：6 Ω 電阻兩端有 12 V，電流是 2 A。電壓變成 24 V 時，要用 12 Ω 才能保持 2 A。"], ["R ÷ 2 → I × 2", "At the same voltage, halving resistance doubles current. This model keeps temperature fixed.", "相同電壓下，電阻減半，電流加倍。這個模型保持溫度不變。"]], "takeaway": ["Ohm’s law relates voltage, current and resistance for an ohmic component under constant physical conditions. Our ideal circuit omits heating and power limits; not every real component obeys this model.", "在物理條件不變時，歐姆定律描述歐姆元件的電壓、電流和電阻關係。理想電路略去發熱和功率限制；不是所有真實元件都符合這個模型。"], "question": ["If voltage and resistance both double, what happens to the current?", "如果電壓和電阻同時加倍，電流會怎樣？"]},
    budget: {"title": ["Follow every litre", "追蹤每一公升"], "steps": [["💧 + 💧", "Water entering adds to what was already stored.", "流入的水增加原本的存水量。"], ["− 💧", "Release and evaporation both move water outside the cistern boundary. Evaporated water remains in the wider water cycle.", "放水和蒸發都把水移出蓄水池邊界。蒸發的水仍在更大的水循環之中。"], ["20 + 10 − 2 − 8 = 20", "Example: start with 20 L, gain 10 L, lose 2 L to evaporation and release 8 L. The final store is 20 L.", "例子：起初 20 L，流入 10 L，蒸發 2 L，放水 8 L，最後存水 20 L。"]], "takeaway": ["Change in storage equals inflow minus outflow. Our exact records omit leaks and overflow and treat each period independently. Real water budgets must account for every important flow and uncertainty.", "存水量變化等於流入減流出。這些精確紀錄略去漏水和溢流，各時段獨立處理。真實水量收支必須考慮所有重要流量和不確定性。"], "question": ["If evaporation increases by 2 L but the target stays the same, how should the release change?", "如果蒸發增加 2 L，但目標不變，放水量應怎樣調整？"]},
    hamming: {"title": ["Count the different positions", "點算不同的位置"], "steps": [["1010 / 1001", "Example: positions 3 and 4 differ. Positions 1 and 2 match.", "例子：位置 3 和 4 不同，位置 1 和 2 相同。"], ["Distance = 2", "Hamming distance counts differing positions in equal-length messages. It is not the difference between their numerical values.", "漢明距離點算等長訊息中不同的位置，不是兩個數值相減。"], ["Flip 3 · flip 4", "For bits, flipping each differing position once transforms one message into the other with the fewest single-bit flips.", "對位元而言，把每個不同位置翻轉一次，就以最少的單位元翻轉次數把一段訊息變成另一段。"]], "takeaway": ["Identical messages have distance zero. We compare two visible messages; distance alone cannot tell which was intended. This is not an error-correcting code or encryption, and it does not allow insertions or deletions.", "完全相同的訊息距離是零。我們比較兩段可見訊息；單憑距離無法判斷原本想傳送哪段。這不是糾錯碼或加密，也不允許插入或刪除位元。"], "question": ["Can different pairs of messages have the same Hamming distance?", "不同的訊息組可以有相同的漢明距離嗎？"]},
    range: {"title": ["How far apart are the extremes?", "兩端相距多少？"], "steps": [["2 · 4 · 9", "The lowest and highest values are the extremes. Here they are 2 and 9.", "最低值和最高值是兩端極值。這裏是 2 和 9。"], ["9 − 2 = 7", "Range is the highest value minus the lowest. It measures spread, not the average.", "全距是最高值減最低值，用來量度分散程度，不是平均數。"], ["4 − (−3) = 7", "Across zero, count both parts: from −3 to 0, then from 0 to 4.", "跨過零時，要計算兩部分：從 −3 到 0，再從 0 到 4。"]], "takeaway": ["Range uses only the extremes. One unusually high or low reading can change it greatly. Rearranging or repeating existing readings leaves the range unchanged. These invented readings are not a weather forecast or evidence of climate change.", "全距只用到兩端極值。一個特別高或低的讀數，可大幅改變全距。重新排列或重複現有讀數，全距不變。這些虛構讀數不是天氣預報，也不是氣候變化的證據。"], "question": ["If all readings rise by 5 °C, does their range change?", "如果所有讀數都上升 5 °C，全距會改變嗎？"]},
    boyle: {"title": ["Less space, more pressure", "空間越小，壓力越大"], "steps": [["6 L → 3 L", "For the same amount of ideal gas at constant temperature, halving volume doubles absolute pressure.", "相同氣體量的理想氣體在恆溫下，體積減半，絕對壓力加倍。"], ["p × V", "Boyle’s law says pressure multiplied by volume stays constant under these conditions.", "波以耳定律指出，在這些條件下，壓力乘以體積保持不變。"], ["⇄", "Expanding the same gas reduces pressure. The gas amount does not disappear when pressure falls.", "讓相同氣體膨脹會降低壓力。壓力下降不代表氣體量消失。"]], "takeaway": ["Our slider compares equilibrium states at fixed temperature, not rapid compression. Heat exchange maintains that temperature. Dots are symbolic, and the model omits friction, timing and real-gas effects. Pressure is absolute, measured relative to a vacuum.", "滑桿比較恆溫下的平衡狀態，不模擬快速壓縮。熱交換使溫度保持不變。圓點是示意，模型略去摩擦、時間和真實氣體效應。這是相對真空量度的絕對壓力。"], "question": ["If the volume triples while temperature and gas amount stay fixed, what happens to pressure?", "若溫度和氣體量不變，體積變成三倍，壓力會怎樣？"]},
    quadrats: {"title": ["From samples to estimates", "從樣本到估計"], "steps": [["□ □", "A quadrat marks a known area. Counting plants inside several quadrats gives sample data.", "樣方標示已知面積。點算多個樣方內的植物，便得到樣本數據。"], ["Σ ÷ m²", "Divide all counted plants by the total sampled area to estimate plants per square metre. Empty plots still count toward the sampled area.", "把全部植株數除以抽樣總面積，估計每平方米植株數。空樣方仍計入抽樣面積。"], ["× m²", "Multiply the sample density by the whole habitat area to estimate its population.", "把樣本密度乘以整個棲地面積，便可估計植物總數。"]], "takeaway": ["The calculation can be exact for the records, but the population total is still an estimate. Samples must represent the habitat. Our four invented plots do not simulate placement, a true total, or an uncertainty range.", "紀錄的計算可以準確，但植物總數仍是估計。樣本必須能代表棲地。四個虛構樣方不模擬選址、真實總數或不確定範圍。"], "question": ["What might happen if you only sampled the patches with the most plants?", "如果只在植物最多的地方抽樣，估計可能怎樣？"]},
    scheduling: {"title": ["Sharing a resource over time", "按時間共用資源"], "steps": [["[ → )", "An interval has a start and an end. Its length is end minus start.", "時段有開始和結束時間，長度等於結束減開始。"], ["2–4 · 4–6", "Example: a booking from 2 to 4 can be followed by one from 4 to 6 when no setup time is needed.", "例子：無需準備時間時，2 至 4 的預約之後，可以立即安排 4 至 6 的預約。"], ["×", "Overlapping bookings need the same resource at the same time. Computers check intervals to prevent conflicts.", "重疊的預約會在同一時間需要相同資源。電腦會檢查時段，避免衝突。"]], "takeaway": ["We treat the end as the instant the telescope is released. Any start that keeps the whole observation inside the window and out of existing bookings is valid. Real scheduling may also need setup time, priorities and more resources.", "我們把結束時間視為釋放望遠鏡的時刻。只要整段觀測在開放時段內，而且不與現有預約重疊，任何開始時間都可行。真實排程還可能需要準備時間、優先次序和更多資源。"], "question": ["If changing observers required one extra time unit, could touching bookings still fit?", "如果更換觀測者需要額外一個時間單位，首尾相接的預約還可行嗎？"]},
    efficiency: {"title": ["Where the energy goes", "能量去了哪裏"], "steps": [["→", "Input energy is transferred into useful work and other forms. Energy is conserved.", "輸入能量轉移成有用功和其他形式。能量是守恆的。"], ["η", "Efficiency compares the useful output with the total input. It is a fraction, not an amount of energy.", "效率比較有用輸出與總輸入。它是比例，不是能量的數量。"], ["60 / 100 = 60%", "Example: 100 J input and 60 J useful work means 60% efficiency. The remaining 40 J is transferred elsewhere.", "例子：輸入 100 J，產生 60 J 有用功，效率就是 60%。餘下 40 J 轉移到其他地方。"]], "takeaway": ["More useful work does not always mean higher efficiency. Our records cover complete cycles with no net energy stored. Other transfers can include heat and sound; they do not represent destroyed energy. These fantasy engines are not construction plans.", "有用功較多，不一定代表效率較高。紀錄涵蓋完整週期，沒有能量淨儲存。其他轉移可包括熱和聲音，不代表能量被消滅。幻想動力機不是施工圖。"], "question": ["If input and useful work both double, does efficiency change?", "如果輸入和有用功都加倍，效率會改變嗎？"]},
    modulo: {"title": ["Round and round", "繞圈的數學"], "steps": [["↻", "One step advances one position. After 11 comes 0 on our twelve-position ring.", "一步前進一個位置。在十二格圓環上，11 之後是 0。"], ["12 → 0", "Twelve steps make a full circuit. Adding a full circuit does not change the final position.", "十二步是一整圈。多走一整圈不會改變終點。"], ["9 + 5 → 2", "Example: start at 9 and take 5 steps. The total 14 leaves remainder 2 after division by 12.", "例子：從 9 出發，走 5 步。總數 14 除以 12，餘數是 2。"]], "takeaway": ["Modulo 12 keeps the remainder from 0 to 11. This is cyclic addition, often called clock arithmetic. Our ring uses 0 where a familiar clock uses 12; it does not model astronomy.", "模 12 運算保留 0 至 11 的餘數。這是循環加法，也常稱為時鐘算術。我們以 0 代替一般時鐘的 12，不模擬天文運動。"], "question": ["Would taking 24 extra steps change your final gate? Why?", "額外走 24 步會改變終點門嗎？為甚麼？"]},
    ions: {"title": ["Counting electric charge", "計算電荷"], "steps": [["+ −", "Protons carry +e and electrons carry −e. Equal counts make a neutral atom.", "質子帶 +e，電子帶 −e。數量相同時，原子是中性的。"], ["+", "Losing electrons leaves more protons than electrons: a positive ion, or cation.", "失去電子後，質子比電子多，形成正離子（陽離子）。"], ["−", "Gaining electrons gives more electrons than protons: a negative ion, or anion.", "得到電子後，電子比質子多，形成負離子（陰離子）。"]], "takeaway": ["Charge in units of e equals protons minus electrons. Changing electron count does not change the element. Our counting model omits shells, energy and stability; it is not a recipe for making ions.", "以 e 為單位的電荷等於質子數減電子數。改變電子數不會改變元素。此計數模型省略殼層、能量與穩定性，不是製造離子的方法。"], "question": ["Why does losing a negative electron make an atom more positive?", "為甚麼失去帶負電的電子，會令原子更偏正電？"]},
    density: {"title": ["Mass in each unit of volume", "每單位體積的質量"], "steps": [["m ÷ V", "Density is mass divided by volume. Grams divided by cubic centimetres gives g/cm³.", "密度是質量除以體積。克除以立方厘米，單位是 g/cm³。"], ["6/2 = 12/4", "For example, 6 g in 2 cm³ and 12 g in 4 cm³ both have density 3 g/cm³.", "例如，6 g、2 cm³ 和 12 g、4 cm³ 的樣本密度都是 3 g/cm³。"], ["m ≠ ρ", "A larger mass alone does not mean a larger density. Always consider the volume too.", "質量較大不一定代表密度較大。還要考慮體積。"]], "takeaway": ["These fictional records use exact measurements and fixed conditions. Density can help compare samples, but equal density alone does not identify a material.", "這些虛構紀錄使用精確數據與固定條件。密度有助比較樣本，但單靠相同密度不能辨認材料。"], "question": ["If mass stays the same and volume doubles, what happens to density?", "如果質量不變而體積加倍，密度會怎樣改變？"]},
    area: {"title": ["Inside and around", "內部與四周"], "steps": [["▦", "Area counts the unit squares covering the inside. For a rectangle, multiply its two side lengths.", "面積計算覆蓋內部的單位方格。長方形的面積是兩條相鄰邊長相乘。"], ["□", "Perimeter measures the outside boundary. Add all four side lengths.", "周界量度外部邊界。把四條邊長相加。"], ["▭ □", "A 2 by 6 rectangle and a 3 by 4 rectangle both cover 12 square units, but their perimeters are 16 and 14 units.", "2 × 6 和 3 × 4 的長方形面積都是 12 平方單位，但周界分別是 16 和 14 單位。"]], "takeaway": ["Area uses square units; perimeter uses length units. Equal area does not guarantee equal perimeter. Our border has no thickness and tiles have no gaps.", "面積用平方單位，周界用長度單位。面積相同，周界不一定相同。此模型的邊界沒有厚度，方磚之間沒有空隙。"], "question": ["Can two rectangles have equal perimeters but different areas?", "兩個長方形可以周界相同、面積不同嗎？"]},
    osmosis: {"title": ["Water through a membrane", "水穿過薄膜"], "steps": [["◆ │ ◆", "A selectively permeable membrane can let water cross while keeping a solute on its own side.", "選擇性滲透膜可讓水通過，同時把某種溶質留在原來的一邊。"], ["→", "With equal initial pressure, net water movement is toward the higher solute concentration in this dilute model. This is osmosis.", "在這個稀溶液模型中，起始壓力相同時，水的淨移動朝向溶質濃度較高的一邊。這是滲透作用。"], ["⇄", "Equal concentrations at equal pressure mean no net movement, not stopped water molecules. Water still crosses both ways.", "相同壓力下，濃度相同代表沒有淨移動，不是水分子停止。水仍向兩邊通過。"]], "takeaway": ["We compare equal starting solution volumes and the same solute. Only water crosses. This predicts initial direction, not speed or final level; later pressure differences can oppose osmosis.", "我們比較相同起始溶液體積與同一種溶質。只有水可通過。模型預測起初方向，不預測速率或最終水位；其後的壓力差可抵銷滲透作用。"], "question": ["If the solute could also cross, would this model still apply unchanged?", "如果溶質也可通過，這個模型還能原封不動地使用嗎？"]},
    spectra: {"title": ["Light carries clues", "光帶來線索"], "steps": [["┃ ┃", "A spectrum separates light by wavelength. Bright emission lines mark light emitted at particular wavelengths.", "光譜按波長分開光。明亮的發射線表示特定波長發出的光。"], ["▰┃▰", "Gas in front of a broad light source can absorb particular wavelengths, leaving dark absorption lines.", "寬廣光譜的光源前方若有氣體，氣體可吸收特定波長，留下暗的吸收線。"], ["↔", "Matching absorption and emission line positions helps identify materials in distant objects.", "比較吸收線與發射線的位置，有助辨認遙遠天體中的物質。"]], "takeaway": ["Our eight-slot patterns are invented, not measured element spectra. Real spectra contain many lines; temperature, mixtures and motion matter. This puzzle isolates position matching.", "我們的八格圖案是虛構的，不是量度所得的元素光譜。真實光譜有許多譜線；溫度、混合物和運動都會影響光譜。這個謎題只練習位置配對。"], "question": ["Would equal numbers of lines guarantee the same pattern?", "譜線數目相同，就一定是相同圖案嗎？"]},
    sets: {"title": ["Three ways to combine lists", "合併名冊的三種方法"], "steps": [["A ∩ B", "Intersection keeps only members found in both sets.", "交集只留下兩個集合都有的成員。"], ["A ∪ B", "Union includes members of either set, including shared members. Each member appears once.", "聯集包含至少一個集合有的成員，包括共有成員。每個成員只出現一次。"], ["A − B", "Difference keeps members of A that are not in B. Reversing A and B can change the answer.", "差集留下 A 有而 B 沒有的成員。對調 A 和 B，答案可能不同。"]], "takeaway": ["Sets record membership, not order or how many copies there are. These fictional plant lists are data puzzles, not habitat or botanical classification claims. Computers use set operations to compare collections of data.", "集合記錄成員資格，不記錄次序或重複數量。這些虛構植物名冊是數據謎題，不是棲息地或植物分類的描述。電腦會用集合運算比較數據。"], "question": ["If a name is in both lists, how many times should it appear in their union?", "如果一個名稱在兩份名冊都有，它應在聯集中出現多少次？"]},
    hydraulics: {"title": ["Pressure carries the push", "壓力傳遞推力"], "steps": [["F ÷ A", "An input force creates pressure in the enclosed liquid.", "輸入力在密閉液體內產生壓力。"], ["Equal pressure", "The pressure change reaches the other piston. A larger face gives more force at the same pressure.", "壓力變化傳到另一個活塞。壓力相同時，端面越大，力越大。"], ["More force · less travel", "The same liquid volume moves between pistons. A larger output piston moves a shorter distance, so force gain does not create energy.", "活塞之間移動的液體體積相同。較大的輸出活塞行程較短，因此增加力不會創造能量。"]], "takeaway": ["This ideal model uses an enclosed incompressible liquid, negligible friction and piston weight, and ignores pressure differences due to height. Output force = input force × output area ÷ input area. Travel uses equal displaced volumes and is rounded to 0.1 cm. The artwork is decorative, not a construction plan.", "理想模型採用密閉、不可壓縮的液體，忽略摩擦、活塞重量及高度引起的壓力差。輸出力 = 輸入力 × 輸出面積 ÷ 輸入面積。行程由相同排液體積計算，取至 0.1 厘米。插圖是裝飾，不是施工圖。"], "question": ["If you double the output area without changing the input, what happens to output force and travel?", "若輸入不變，把輸出面積加倍，輸出力和行程會怎樣改變？"]},
    isotopes: {"title": ["One element, different isotopes", "同一元素，不同同位素"], "steps": [["6 p → C", "Six protons identify carbon. Changing the proton count changes the element.", "六個質子代表碳。改變質子數就改變了元素。"], ["6 p + 6 n · 6 p + 7 n", "Carbon-12 and carbon-13 have the same proton count but different neutron counts. They are different isotopes of carbon.", "碳-12 和碳-13 的質子數相同，中子數不同，是碳的不同同位素。"], ["A = p + n", "Mass number counts protons and neutrons. Equal mass numbers alone do not mean equal elements.", "質量數計算質子和中子總數。質量數相同，不代表元素相同。"]], "takeaway": ["Our cards describe nuclei using particle counts. They omit electrons, nuclear geometry, abundance and radioactive decay; no real substances are handled. Lantern colours are decorative and do not identify elements. A mass number is an integer count, not the precise atomic mass.", "卡片以粒子數目描述原子核，省略電子、原子核形狀、豐度和放射性衰變，不需接觸任何真實物質。燈光顏色只是裝飾，不代表元素。質量數是整數計數，不是精確原子質量。"], "question": ["Could two different elements both have mass number 14? Which count would tell them apart?", "兩種不同元素可以都有質量數 14 嗎？哪個數量可以區分它們？"]},
    mean: {"title": ["The equal-share number", "均分後的數量"], "steps": [["2 + 4 + 6 = 12", "Example: three bowls contain twelve pearls altogether.", "例子：三隻碗一共有十二顆珍珠。"], ["12 ÷ 3 = 4", "Moving pearls between bowls keeps the total unchanged. Four in every bowl uses all twelve.", "在碗之間移動珍珠，總數不變。每碗四顆，剛好用完十二顆。"], ["Mean = 4", "The arithmetic mean is the sum of the values divided by how many values there are. Count empty bowls too.", "算術平均數是所有數值的總和除以數值的個數。空碗也要計算。"]], "takeaway": ["These puzzles have whole-number means so pearls never need splitting. Other data can have a fractional mean, and the mean need not be one of the original values. Pearls are counting tokens; their physical sizes do not affect this model.", "這些謎題的平均數都是整數，所以不必切開珍珠。其他數據的平均數可以是分數，也不一定是原本數值之一。珍珠是計數籌碼，大小不影響模型。"], "question": ["If you add an empty bowl without adding pearls, will the equal share grow or shrink?", "若增加一隻空碗，卻不增加珍珠，均分後的數量會增加還是減少？"]},
    speed: {"title": ["One speed for the whole journey", "全程的一個速率"], "steps": [["60 m ÷ 10 s", "Example: 60 metres in 10 seconds gives an average speed of 6 m/s.", "例子：10 秒走 60 米，平均速率是 6 米每秒。"], ["Σ distance / Σ time", "Add all the distances and all the elapsed times before dividing. Unequal-time parts cannot be given equal weight.", "先加總所有路程及所有時間，再相除。時間不同的各段不能當作佔相同比重。"], ["Move + wait", "Waiting adds time but no distance. Include it when finding the average for the whole journey.", "停留增加時間，卻不增加路程。計算全程平均速率時也要包括它。"]], "takeaway": ["Average speed is total distance divided by total elapsed time. It need not be the speed at any particular moment. Our fictional records use exact distances and times; we do not model winds, acceleration, fuel or real airship flight. The comparison is a steady-speed distance model, not a stopwatch.", "平均速率等於總路程除以總時間，不一定等於某一刻的速率。虛構紀錄使用精確路程及時間，不模擬風、加速、燃料或真實飛船飛行。比較模型以固定速率計算路程，不是計時器。"], "question": ["If the courier waits longer but flies the same distance, what happens to its whole-journey average speed?", "若信使飛行路程不變，但停留更久，全程平均速率會怎樣改變？"]},
    dependencies: {"title": ["What must happen first?", "甚麼必須先做？"], "steps": [["A → B", "A prerequisite is a step that must be completed before another step can begin.", "先決步驟是另一個步驟開始前，必須先完成的步驟。"], ["A → B → C", "Following every arrow gives a valid order. A does not need to sit immediately beside every step that depends on it.", "遵守所有箭頭就得到可行次序。A 不必緊貼每個依賴它的步驟。"], ["A B C · B A C", "If C needs both A and B, but A and B do not depend on each other, either can come first.", "若 C 需要 A 和 B，但 A 與 B 互不依賴，兩者都可以先做。"]], "takeaway": ["This is topological ordering: arrange tasks while respecting every dependency. Our plans have no dependency cycles and every task appears once. Rune rules are fictional, not real boat-building instructions. We do not model task duration or parallel execution.", "這叫拓撲排序：排列工作時遵守每項依賴關係。這些計劃沒有依賴循環，每個工作出現一次。符文規則是虛構的，不是真實造船步驟，也不模擬工作時間或同時執行。"], "question": ["What would go wrong if A needed B first, while B also needed A first?", "如果 A 要先完成 B，而 B 也要先完成 A，會出現甚麼問題？"]},
    diffusion: {"title": ["Moving both ways", "兩邊都在移動"], "steps": [["⇄", "Particles move randomly. They can cross a passage in either direction.", "粒子隨機運動，可以向任一方向通過通道。"], ["5 → · ← 1", "Example: five cross right and one crosses left. The net movement is four to the right.", "例如：五個向右，一個向左。淨移動就是四個向右。"], ["3 → · ← 3", "Equal crossings mean no net movement, not no movement. This is a picture of dynamic equilibrium.", "通過數目相等表示沒有淨移動，不是沒有移動。這是動態平衡的圖解。"]], "takeaway": ["For equal volumes, more particles means higher concentration. Diffusion has an average net flow from higher to lower concentration. Our fixed quarter-transfer rule illustrates this trend, not individual random paths or a real diffusion rate. We omit temperature, collisions, selective membranes and water flow.", "體積相同時，粒子越多，濃度越高。擴散的平均淨流動由高濃度往低濃度。固定轉移四分之一的規則只圖解這個趨勢，不表示個別隨機路徑或真實擴散速率。我們略去溫度、碰撞、選擇性膜及水流。"], "question": ["If both sides have equal concentration, do the particles stop moving?", "如果兩邊濃度相同，粒子會停止移動嗎？"]},
    angles: {"title": ["Three corners, one straight angle", "三個角，合成平角"], "steps": [["△", "An interior angle sits inside the triangle where two sides meet.", "內角位於三角形內部，是兩條邊相交的角。"], ["A + B + C = 180°", "On a flat plane, the three interior angles together make a straight angle.", "在平面上，三個內角合起來等於一個平角。"], ["180° − 50° − 60° = 70°", "For example, subtract the two known angles from 180° to find the missing angle.", "例如，從 180° 減去兩個已知角，就能找到缺失的角。"]], "takeaway": ["The rule applies to flat triangles. Our sail plans are ideal flat shapes, not curved cloth or a sailing simulation. The separate gauge shows your proposed angle; it does not change the fixed plan.", "這個規則適用於平面三角形。船帆圖則是理想平面形狀，不是彎曲布料或航海模擬。旁邊的量角器顯示你提出的角度，不會改變固定圖則。"], "question": ["Could a flat triangle have two angles of 100°? Why?", "平面三角形可以有兩個 100° 的角嗎？為甚麼？"]},
    reactions: {"title": ["Keep every atom", "保留每一顆原子"], "steps": [["H₂ + O₂ → H₂O", "A formula says which atoms belong to one molecule. H₂O contains two hydrogen atoms and one oxygen atom.", "化學式表示一個分子含有哪些原子。H₂O 含兩個氫原子和一個氧原子。"], ["2 H₂ + O₂ → 2 H₂O", "The large numbers count whole molecules. This example has four H atoms and two O atoms on each side.", "前面的大數字表示整個分子的數量。這個例子兩邊各有四個 H 原子和兩個 O 原子。"], ["⚖", "Chemical reactions rearrange atoms. Each kind of atom is conserved, so mass is conserved too.", "化學反應重新組合原子。每種原子的數目守恆，因此質量也守恆。"]], "takeaway": ["Balancing changes molecule counts, not chemical formulas. Multiples also balance; we use the smallest positive whole-number ratio. These are atom-count diagrams, not reaction instructions or simulations of speed, energy, catalysts or equilibrium. The arrow shows the reaction being represented, not a promise it occurs by itself.", "配平改變分子數量，不改化學式。整倍數也能配平；這裏採用最簡正整數比。這些是原子計數圖，不是實驗步驟，也不模擬速率、能量、催化劑或平衡。箭頭表示所描述的反應，不代表它會自行發生。"], "question": ["Why would changing H₂O to H₂O₂ change the substance instead of balancing the same reaction?", "為甚麼把 H₂O 改成 H₂O₂ 是改變物質，而不是配平同一反應？"]},
    runoff: {"title": ["Follow the slope", "沿着斜坡走"], "steps": [["💧", "Gravity pulls water downhill. Some rain runs over the ground as runoff.", "重力使水往低處流。有些雨水沿地面流動，成為地表徑流。"], ["9 → 7 → 6", "Each move on our height map reaches a lower neighbour.", "在這幅高度圖上，每一步都到達較低的相鄰格。"], ["⚑", "A downhill branch can lead to a hollow instead of the reservoir. Look at the whole route.", "下坡分支可能通往低窪處，而不是水庫。要看看整條路徑。"]], "takeaway": ["This puzzle follows one chosen route through square tiles. Real water can spread, soak in or pool and overflow. We do not model these processes, erosion or flow speed. Undo edits your plan; it does not make water flow uphill. The artwork is a story scene, not the height map.", "這個謎題只追蹤方格上一條選定路徑。真實水流可分散、滲入地面，或積聚後溢出；模型沒有模擬這些過程、侵蝕或流速。退回是修改計劃，不是讓水倒流上坡。插圖是故事場景，不是高度圖。"], "question": ["Can the lowest nearby tile always lead to your chosen reservoir?", "附近最低的格子，一定能通往你選定的水庫嗎？"]},
    carry: {"title": ["When two ones meet", "兩個 1 相遇"], "steps": [["1 + 1 = 10₂", "Binary uses only 0 and 1. Two is written 10: zero ones and one two.", "二進位只用 0 和 1。二寫成 10：個位是 0，二位是 1。"], ["← 1 | 0", "Write 0 in this column and carry 1 into the next column on the left. Its place value is twice as large.", "本欄寫 0，把 1 進到左邊一欄。左邊一欄的數值是兩倍。"], ["1 + 1 + 1 = 11₂", "Include a carry that arrived from the right. Three ones mean write 1 and carry 1 again.", "別忘了加上右邊送來的進位。三個 1 表示本欄寫 1，再向左進 1。"]], "takeaway": ["The sum row stores the final answer. The carry row records the extra bits passed between columns; it is not another number to add afterward.", "總和那行就是最後答案。進位行記下各欄傳送的額外位元，不是最後再加一次的另一個數。"], "question": ["Why does a carry move left instead of right?", "為甚麼進位要向左，而不是向右？"]},
    pendulum: {"title": ["A longer swing", "擺長與時間"], "steps": [["↔", "One full swing travels from one side to the other and back. Its time is called the period.", "一次完整來回是從一邊擺到另一邊，再回到原來那邊。所需時間叫週期。"], ["¼ m → 1.0 s", "With the same gravity and a small release angle, a shorter pendulum returns sooner.", "重力相同、放開角度很小時，較短的擺較快回到起點。"], ["1 m → 2.0 s", "A longer pendulum takes more time. Four times the length gives about twice the period.", "較長的擺需要較多時間。擺長變成四倍，週期約為兩倍。"]], "takeaway": ["This is an ideal small-angle model at Earth gravity. It ignores air resistance and friction. Readings are rounded to 0.1 seconds; the glowing lantern is a pretend point mass.", "這是地球重力下的小角度理想模型，忽略空氣阻力和摩擦。讀數取至 0.1 秒；發光擺燈代表理想質點。"], "question": ["Would doubling the length double the period, or make it grow by less?", "擺長加倍，週期會加倍，還是增加得較少？"]},
    rotation: {"title": ["Follow the turn", "跟着轉一轉"], "steps": [["↻ 90°", "A clockwise quarter-turn moves the top-left corner to the top-right.", "順時針轉四分之一圈，左上角移到右上角。"], ["↻ 180°", "Two quarter-turns make a half-turn. Opposite corners trade places.", "兩次四分之一圈就是半圈。對角位置互換。"], ["↺ 90°", "An anticlockwise quarter-turn moves the top-left corner to the bottom-left. The centre never moves.", "逆時針轉四分之一圈，左上角移到左下角。中心始終不動。"]], "takeaway": ["Rotation turns a whole pattern around a centre. It keeps the size, shape and distance from the centre unchanged.", "旋轉把整幅圖案繞中心轉動，大小、形狀和離中心的距離都不變。"], "question": ["After four clockwise quarter-turns, where will every tile be?", "順時針轉四次四分之一圈後，每塊方塊會在哪裏？"]},
    substances: {"title": ["What is inside?", "裏面有甚麼？"], "steps": [["O–O", "Oxygen molecules contain only oxygen atoms. A pure oxygen sample is an element.", "氧分子只含氧原子。純氧樣本是元素。"], ["H–O–H", "Water joins hydrogen and oxygen atoms. Pure water is a compound, even with many identical molecules.", "水把氫、氧原子結合起來。即使有許多相同分子，純水仍是化合物。"], ["O–O + O–C–O", "Oxygen and carbon dioxide together form a mixture. Different substances share the space.", "氧氣和二氧化碳放在一起是混合物，不同物質共處一個空間。"]], "takeaway": ["Our dots and lines show atom types and connections, not true colours, sizes or shapes. No reactions happen in this cabinet.", "圓點和線段表示原子種類及連接，不代表真實顏色、大小或形狀。秘櫃裏沒有發生化學反應。"], "question": ["If you add more pure water to pure water, does it become a mixture?", "把更多純水加入純水，會變成混合物嗎？"]},
    dna: {"title": ["Partners in DNA", "DNA 的伙伴"], "steps": [["A · T · C · G", "These letters stand for four kinds of DNA bases.", "這些字母代表 DNA 的四種鹼基。"], ["A ↔ T · C ↔ G", "Across the two strands, A pairs with T and C pairs with G.", "在兩條鏈之間，A 與 T 配對，C 與 G 配對。"], ["ATC ↔ TAG", "Knowing one side helps us rebuild its partner. Real DNA twists into a double helix.", "知道其中一邊，就能補出另一邊的伙伴。真實 DNA 扭成雙螺旋。"]], "takeaway": ["This is a flat pairing model with pretend colours and short example strands. It does not show all the molecules or how cells copy DNA.", "這是平面的配對模型，顏色和短鏈是教學例子，沒有顯示所有分子或細胞複製 DNA 的過程。"], "question": ["If one A changes to C, what partner would that position need?", "如果一個 A 改成 C，那個位置需要甚麼伙伴？"]},
    pressure: {"title": ["Spread the push", "把力分散"], "steps": [["40 N", "The stone pushes down with a fixed force.", "石塊向下施加固定的力。"], ["1 m² → 2 m²", "Spread 40 newtons over two square metres. Each square metre carries 20 newtons on average.", "把 40 牛頓分布在兩平方米上，每平方米平均承受 20 牛頓。"], ["20 Pa", "Pressure is force divided by contact area. A bigger base lowers pressure when the force stays the same.", "壓強等於力除以接觸面積。力相同時，底座越大，壓強越低。"]], "takeaway": ["Our model spreads the force evenly over a rigid base. It shows average pressure, not how deeply real sand sinks.", "模型把力平均分布在剛性底座上，顯示平均壓強，不計算真實沙地的下陷深度。"], "question": ["What happens if the force and contact area both double?", "如果力和接觸面積都加倍，壓強會怎樣？"]},
    median: {"title": ["The middle reading", "正中間的讀數"], "steps": [["8 · 4 · 6", "Three readings arrive out of order.", "三個讀數的次序亂了。"], ["4 · 6 · 8", "Line them up from smallest to largest.", "把它們由小至大排列。"], ["→ 6 ←", "Six sits in the middle. One tile lies on each side. Six is the median.", "6 位於正中間，左右各有一塊。6 就是中位數。"]], "takeaway": ["With an odd number of readings, sort them and take the middle one. Repeated readings each get a place.", "讀數數目是單數時，先排序，再取正中間的讀數。重複的讀數也各佔一個位置。"], "question": ["If 8 rose to 80, would the middle tile move?", "如果 8 變成 80，中間那塊會改變嗎？"]},
    mapscale: {"title": ["How far is one block?", "一格有多遠？"], "steps": [["▰", "A map shrinks a place so it fits on the page.", "地圖把地方縮小，讓它能放在一頁紙上。"], ["▰ = 2 km", "On this example map each block stands for two kilometres.", "在這個例子中，地圖上每格代表兩公里。"], ["3 × 2 = 6", "Three such blocks make a six-kilometre route.", "三格這樣的小格，就是六公里的路程。"]], "takeaway": ["Count the blocks, then multiply by the kilometres per block on that chart.", "先數小格，再乘以該幅圖上每格代表的公里數。"], "question": ["If the same three blocks each stood for four kilometres, how far would you travel?", "如果同樣三格，每格改為代表四公里，全程有多遠？"]},
    pixels: {"title": ["A picture made of bits", "用位元畫圖"], "steps": [["0 · 1", "One bit has two possible values. Here they stand for blue and gold.", "一個位元有兩個可能值。在工坊裏，它們代表藍色和金色。"], ["0 1 0", "Each bit picks the colour of one pixel. This row has gold in the middle.", "每個位元決定一個像素的顏色。這一行的中間是金色。"], ["3 × 3", "Stack three rows of three bits. Nine bits describe all nine squares.", "把三行、每行三個位元疊起來。九個位元就記下了九格的顏色。"]], "takeaway": ["Knowing the width, reading order and two colours lets another maker rebuild your picture.", "知道圖像的闊度、讀取次序和兩種顏色，另一位工匠就能重現你的拼畫。"], "question": ["If you change only the last bit, which tile changes?", "如果只改最後一個位元，哪塊磚會改變？"]},
    bells: {"title": ["When will two bells meet again?", "雙鐘何時再次齊鳴？"], "steps": [["2 → 4 → 6", "A bell that rings every two minutes rings at 2, 4, 6 and onward.", "每兩分鐘響一次的鐘，在第 2、4、6 分鐘響起，之後繼續。"], ["3 → 6", "A three-minute bell reaches 3, then 6. Both lists now contain 6.", "每三分鐘響一次的鐘，在第 3、6 分鐘響起。兩個紀錄都有 6。"], ["6 ♬", "The first shared minute after the start is 6. We call it the least common multiple of 2 and 3.", "開始後第一次齊鳴是在第 6 分鐘。6 就是 2 和 3 的最小公倍數。"]], "takeaway": ["The earliest shared chime is the smallest positive number in both lists of multiples.", "最早再次齊鳴的時間，就是兩組倍數中最小的共同正數。"], "question": ["The bells meet at 6. At which minute will they meet again?", "雙鐘在第 6 分鐘齊鳴。下一次齊鳴是第幾分鐘？"]},
    ph: {"title": ["A number tells a story", "數字說出性質"], "steps": [["pH < 7", "At 25 °C, a water-based sample below pH 7 is acidic.", "在 25 °C，水溶液 pH 低於 7 是酸性。"], ["pH = 7", "At this temperature, pH 7 is neutral. Neutral does not mean safe to drink.", "在這溫度，pH 7 是中性。中性並不代表可以飲用。"], ["pH > 7", "Above pH 7 is alkaline. Compare readings rather than guessing from a bottle’s appearance.", "pH 高於 7 是鹼性。比較讀數，不要靠小瓶外觀猜測。"]], "takeaway": ["Our colours label categories. Real indicators have their own colour ranges; pH readings provide the evidence.", "遊戲顏色標示分類。真實指示劑有自己的變色範圍；pH 讀數才是證據。"], "question": ["If a sample changes from pH 5 to pH 6, is it neutral yet?", "樣本由 pH 5 變成 pH 6，就已經中性了嗎？"]},
    inheritance: {"title": ["One from each parent", "兩株親本各給一個"], "steps": [["P + p → Pp", "Each parent passes on one version of a gene, called an allele. The offspring has a pair.", "每株親本傳下一個基因版本，稱為等位基因。後代因此有一對。"], ["PP · Pp · pp", "In this pea model, PP and Pp make purple flowers. A hidden p can be passed on; pp makes white.", "在豌豆模型中，PP 和 Pp 開紫花。沒有顯現的 p 仍可傳下去；pp 開白花。"], ["¼ + ¼ + ¼ + ¼", "Four boxes show equally likely combinations. They do not promise the colours of exactly four plants.", "四格顯示機會相等的配對，不保證剛好四株植物的花色分布。"]], "takeaway": ["Inheritance keeps gene versions, rather than mixing flower colours like paint. Many traits are more complex than this model.", "遺傳保留基因版本，不像混合顏料般把花色混在一起。許多性狀比這模型複雜。"], "question": ["Can two purple Pp parents have a white-flowered offspring?", "兩株紫花 Pp 親本能有白花後代嗎？"]},
    primes: {"title": ["The secret of prime numbers", "質數的秘密"], "steps": [["2 × 3 = 6", "Six gems make a filled rectangle with two rows and three columns. Six is composite.", "六顆寶石能填滿兩行三列的長方形。6 是合成數。"], ["1 × 7 = 7", "Seven only makes a single row or a single column. Its positive factors are 1 and 7, so it is prime.", "七顆只能排成單行或單列。它的正因數只有 1 和 7，所以是質數。"], ["1 ≠ prime", "One has just one positive factor. It is neither prime nor composite. Two has two factors and is prime!", "1 只有一個正因數，既不是質數，也不是合成數。2 有兩個因數，是質數！"]], "takeaway": ["Prime numbers have exactly two positive whole-number factors: 1 and themselves.", "質數剛好有兩個正整數因數：1 和本身。"], "question": ["Nine is odd. Does that make it prime? Try arranging nine gems.", "9 是奇數，所以一定是質數嗎？試試排列九顆寶石。"]},
    springs: {"title": ["Stretch and return", "伸長與復原"], "steps": [["0 → ↝", "Extension is how much longer the spring becomes. It is not the whole length of the spring.", "伸長量是彈簧增加的長度，不是整條彈簧的長度。"], ["1 N → 2 N", "For the same ideal spring, twice the pulling force gives twice the extension.", "同一條理想彈簧，拉力加倍，伸長量也加倍。"], ["↝ ↝", "A stiffer spring needs more force for the same extension. Real springs only follow this pattern over a limited range.", "要伸長相同距離，較硬的彈簧需要較大拉力。真實彈簧只在有限範圍遵從這規律。"]], "takeaway": ["Compare force and extension for the same spring. Release the force and our model returns to its original length.", "比較同一條彈簧的拉力和伸長量。放開拉力，模型中的彈簧便回到原長。"], "question": ["Would two different springs always stretch equally under the same pull?", "兩條不同彈簧受到相同拉力，一定伸長相同距離嗎？"]},
    queue: {"title": ["First in, first out", "先進先出"], "steps": [["A → B → C", "A joins first, then B and C. New arrivals join the back.", "A 先來，然後是 B 和 C。新旅客排在隊尾。"], ["A ← [B C]", "The front traveller boards first. Everyone behind moves forward.", "隊首旅客先登船，後面的向前移。"], ["[B C D]", "D can join while B and C wait. D must wait behind them.", "B 和 C 等候時，D 可以加入，但要排在他們後面。"]], "takeaway": ["A queue preserves arrival order: first in, first out (FIFO).", "隊列保留到達次序：先進先出（FIFO）。"], "question": ["If Moon arrives before Star, can Star board first in this queue?", "如果月亮比星星早到，星星能在這條隊列中先登船嗎？"]},
    garden: {"title": ["Inside and around", "裏面和外圈"], "steps": [["▭", "Walk around the fence. Each edge piece adds one unit to the perimeter.", "沿圍牆走一圈。每一小段令周界增加一個單位。"], ["2 × 4", "Look inside. Two rows of four squares make space for eight seeds.", "看看裏面。每行四格，兩行共有八格，可種八顆種子。"], ["1 × 5 ↔ 2 × 4", "Both beds use twelve fence pieces. One holds five seeds; the other holds eight!", "兩個花圃都用十二段圍牆，一個可種五顆，另一個卻可種八顆！"]], "takeaway": ["The same perimeter can enclose different areas.", "周界相同的花圃，可以有不同的面積。"], "question": ["What happens to the number of squares if you just turn a bed sideways?", "如果只把花圃轉向，方格數目會改變嗎？"]},
    dawn: {"title": ["Our turning world", "我們轉動的世界"], "steps": [["☀ → ◐", "The side of Earth facing the Sun receives daylight. The other side is dark. The Sun does not switch off at night!", "面向太陽的一面受到陽光照射，另一面是黑夜。夜晚不是太陽關掉了！"], ["↶ Earth · 地球", "Earth turns. A place enters sunlight at sunrise and leaves it at sunset. From above the North Pole, the turn is anticlockwise.", "地球不斷自轉。一個位置在日出時進入陽光，日落時離開陽光。從北極上方看，自轉方向是逆時針。"], ["日出 → 正午 → 日落 → 午夜 · Sunrise → Noon → Sunset → Midnight", "The observer stays on Earth while the day changes. Our equator model leaves out tilt, seasons and the atmosphere; the picture is not to scale.", "觀察者留在地球上，一天中的時段隨自轉改變。赤道模型省略傾斜、季節和大氣，圖片並非按比例。"]], "takeaway": ["Day and night happen because Earth rotates. Local solar noon and midnight describe positions relative to the Sun, not a time-zone clock.", "地球自轉帶來晝夜。當地太陽正午和午夜描述相對太陽的位置，不是時區鐘錶時間。"], "question": ["When your place has midnight, what is happening on the opposite side of Earth in this model?", "在這個模型中，你的位置是午夜時，地球相反一面是甚麼時段？"]},
    ink: {"title": ["One ink, several ingredients", "一瓶墨水，多種成分"], "steps": [["◆ + ▲ → ◆   ▲", "An ink can contain several dyes. Paper chromatography helps separate them as solvent moves through the paper.", "一瓶墨水可以含有多種染料。溶劑沿紙張移動時，紙色譜法幫助把它們分離。"], ["2 cm · 5 cm · 8 cm", "Dyes interact differently with the solvent and stationary material. In our model, Ruby, Amber and Sapphire travel different distances.", "染料與溶劑及固定材料的相互作用不同。在模型中，紅寶、琥珀和藍寶染料移動不同距離。"], ["◆ + ●", "Compare a mystery strip with known dyes using the same paper and solvent. Matching spots suggest which ingredients may be present.", "使用相同紙張和溶劑，把神秘紙條與已知染料比較。相同色點提示可能有哪些成分。"]], "takeaway": ["Our fictional dyes have distinct spots. Real dyes can overlap, so one matching spot does not prove identity. This is a virtual comparison, with no real chemicals needed.", "虛構染料的色點各不相同。真實染料可以重疊，因此一個相同色點不能證明身分。這是虛擬比較，不需要真實化學品。"], "question": ["Would it be a fair comparison if one strip used a different solvent?", "如果其中一張紙條用了不同溶劑，比較還公平嗎？"]},
    xor: {"title": ["Different lights, one bright result!", "兩燈不同，結果亮起！"], "steps": [["0 ⊕ 1 = 1", "XOR compares a pair of bits. When exactly one is on, the result is on. Try the other order: 1 XOR 0 is also 1.", "XOR 比較一對位元。只有其中一個亮起，結果就會亮起。倒轉次序，1 XOR 0 也等於 1。"], ["0 ⊕ 0 = 0 · 1 ⊕ 1 = 0", "When the two inputs match, the result is off. Two ON inputs do not make a brighter light! These are data bits, not real light mixing.", "兩個輸入相同，結果便熄滅。兩個亮燈不會變得更光！這是資料位元，不是真實混光。"], ["0 → 1 → 0", "A switch at 1 flips its incoming bit. Flip it twice and it returns to where it started. A switch at 0 leaves it alone.", "開關為 1，會反轉傳入位元。反轉兩次便回復原狀；開關為 0，位元保持不變。"]], "takeaway": ["XOR means different gives 1 and same gives 0. Computers apply it to matching bit positions. This puzzle is not secure encryption.", "XOR 就是不同得 1、相同得 0。電腦把它用在相同位置的位元上。本謎題不是安全加密。"], "question": ["What happens if you apply the same row of switches twice?", "把同一排開關作用兩次，燈號會怎樣？"]},
    caravan: {"title": ["Share every gem", "每顆寶石都分好"], "steps": [["12 ◆ + 18 ●", "Every pack needs the same contents as every other pack. The two colours do not need to match each other.", "每包的內容要跟其他包相同，但紅藍兩種寶石不必一樣多。"], ["3 × (4 ◆ + 6 ●)", "Three packs work: each has four red and six blue. But can we make more packs?", "三包可以：每包四紅六藍。但可以分成更多包嗎？"], ["6 × (2 ◆ + 3 ●)", "Six is the greatest number that divides both 12 and 18 exactly. It is their greatest common factor!", "六是能把 12 和 18 都整除的最大數，這就是最大公因數！"]], "takeaway": ["A common factor divides both totals without leftovers. The greatest one makes the most identical packs.", "公因數能把兩個總數整除，沒有剩餘。最大的公因數能分成最多包相同的寶石包。"], "question": ["Would 12 red and 20 blue also make six identical packs?", "12 顆紅和 20 顆藍也能分成六包相同的寶石包嗎？"]},
    ramp: {"title": ["A longer path, a lighter pull", "路程較長，拉力較小"], "steps": [["120 N × 1 m", "Lifting the same treasure to the same height stores the same amount of energy. A ramp changes how you get there.", "把同一寶箱升到相同高度，儲存的能量相同。斜坡改變的是上升的方法。"], ["30 N × 4 m = 120 J", "On an ideal 4-metre ramp, a 30-newton steady pull raises our 120-newton treasure by 1 metre.", "在理想的 4 米斜坡上，以 30 牛頓等速拉動，可把 120 牛頓的寶箱升高 1 米。"], ["15 N × 8 m = 120 J", "Double the ramp length: half the force, twice the travel. Ideal work stays the same. Real friction needs extra work.", "斜坡長度加倍：拉力減半，路程加倍。理想功不變；真實摩擦需要額外的功。"]], "takeaway": ["Ramps trade force for distance. Our model omits friction and acceleration; weight is a force measured in newtons.", "斜坡以路程換取較小的力。模型省略摩擦和加速；重量是以牛頓量度的力。"], "question": ["Would a longer ramp save force, distance, or both?", "較長的斜坡會減少拉力、路程，還是兩者？"]},
    butterfly: {"title": ["One life, changing forms", "生命中的不同模樣"], "steps": [["卵 → 毛毛蟲 · Egg → Caterpillar", "A caterpillar is the larval stage of a butterfly. It hatches from an egg and grows, shedding its skin as it gets bigger.", "毛毛蟲是蝴蝶的幼蟲。牠從卵孵出，生長時會蛻皮。"], ["蛹 → 成蝶 · Chrysalis → Adult", "The caterpillar becomes a pupa, called a chrysalis in butterflies. An adult butterfly emerges after development inside.", "毛毛蟲化成蛹，在蛹內發育，之後成蝶羽化而出。"], ["成蝶 → 新卵 · Adult → New eggs", "After mating, adult females lay eggs for a NEW generation. The adult does not turn into an egg! This four-stage cycle is complete metamorphosis.", "交配後雌成蝶產卵，開始新一代。成蝶不會變成卵！這個四階段週期稱為完全變態。"]], "takeaway": ["A cycle can be drawn starting at any stage, but the order stays the same. Our pictures are generic; size, colours and timing vary by species.", "週期圖可以從任何階段開始，但次序不變。圖片只是示意；大小、顏色和時間隨物種而異。"], "question": ["If your diagram starts with a chrysalis, which stage follows it?", "如果週期圖從蛹開始，下一階段是甚麼？"]},
    echo: {"title": ["There AND back!", "去程加回程！"], "steps": [["→ | ←", "An echo is reflected sound. A pulse travels to a wall and comes back to the listener.", "回音是反射的聲音。聲波到達石壁，再返回聆聽者。"], ["68 + 68 = 136 m", "Example: a wall 68 metres away gives a 136-metre round trip. At our model speed of 340 metres per second, that takes 0.4 seconds.", "例子：石壁在 68 米外，來回共 136 米。模型聲速為每秒 340 米，需要 0.4 秒。"], ["340 × 0.4 ÷ 2 = 68", "Multiply speed by echo time to get the whole journey, then halve it to find the wall distance. A farther wall gives a later echo.", "聲速乘以回音時間，得出整段路程，再除以二，便是石壁距離。石壁越遠，回音越遲返回。"]], "takeaway": ["We use one ideal reflection and a fixed approximate air speed. Real caves have multiple reflections and sound speed changes with temperature. Animation is slowed, not a stopwatch.", "模型只有一次理想反射，空氣聲速是固定近似值。真實洞穴有多次反射，聲速會隨溫度改變。動畫已放慢，不能用作計時。"], "question": ["If the wall distance doubles, what happens to the echo time at the same sound speed?", "聲速不變，石壁距離加倍，回音時間會怎樣？"]},
    dilution: {"title": ["How much in each cup?", "每杯含多少？"], "steps": [["4 ÷ 2 = 2", "Example: 4 colour units in 2 cups of solution means 2 units per cup. Concentration compares amount with volume.", "例子：4 份色素、2 杯溶液，即每杯 2 份。濃度比較物質量與體積。"], ["4 ÷ 4 = 1", "Keep the same 4 units and add water until there are 4 cups. Each cup now has half as much colour. The colour has not vanished!", "保持 4 份色素，加水至 4 杯。每杯色素量變成一半，色素沒有消失！"], ["4/4 = 8/8", "Double both amount and volume: the concentration stays the same, even though there is more solution.", "物質量和體積同時加倍，濃度不變，但溶液更多了。"]], "takeaway": ["All colour is dissolved and mixed evenly in this model. The numbers describe final solution volume; the blue shading is only a visual guide.", "本模型的色素全部溶解並均勻混合。數字表示最後溶液體積，藍色深淺只是視覺提示。"], "question": ["If you double only the dissolved colour and keep the volume fixed, what happens?", "如果只把已溶色素量加倍，體積不變，會怎樣？"]},
    stack: {"title": ["Last in, first out!", "後進先出！"], "steps": [["A → B → C", "Push adds an item at the top. Load A, then B, then C: C is now on top.", "push 在頂部加入一項。先放 A，再放 B，最後放 C：C 現在在頂部。"], ["C → B → A", "Pop removes the top item. Unload the whole stack and C leaves first, then B, then A.", "pop 移除頂部一項。卸下整個堆疊，C 最先離開，然後是 B，最後是 A。"], ["↶ LIFO", "Computers use stacks to keep track of things to return to. Our crate puzzle separates loading and unloading; general stacks can mix pushes and pops.", "電腦用堆疊記住之後要返回的項目。本謎題把裝貨和卸貨分開；一般堆疊可以交替加入和移除。"]], "takeaway": ["Only the top item is removed. To deliver a whole batch in a chosen order, load it in reverse order. Crates are a model for data, not a real cargo safety design.", "只移除頂部一項。要把整批依指定次序送出，就倒轉次序裝入。箱子是資料模型，不是真實貨運安全設計。"], "question": ["If you push A, push B, pop, then push C, which item is on top?", "如果先 push A，再 push B，然後 pop，再 push C，頂部是哪一項？"]},
    coordinates: {"title": ["Two numbers name a place!", "兩個數字，標出一個位置！"], "steps": [["(2, 4)", "Example: (2, 4) means 2 across, then 4 up from (0, 0). The first number is x; the second is y.", "例子：(2, 4) 表示從 (0, 0) 橫向 2 格，再向上 4 格。第一個數是 x，第二個是 y。"], ["(2, 4) ≠ (4, 2)", "Order matters! Swapping the numbers can put you somewhere else. Points sit at grid crossings.", "次序很重要！交換數字，可能到達另一個位置。點位於方格線交點上。"], ["(1, 2) → (4, 3)", "Example: start at (1, 2), go 3 right and 1 up. Your new coordinates are (4, 3).", "例子：從 (1, 2) 向右 3 格、向上 1 格，新座標就是 (4, 3)。"]], "takeaway": ["This flat map uses whole numbers 0–5. Coordinates can also use negative numbers or fractions. The star artwork is a story setting, not an astronomical chart.", "這幅平面圖使用 0–5 的整數。座標也可以使用負數或分數。星圖美術是故事背景，不是天文圖表。"], "question": ["When does swapping x and y leave the point in the same place?", "甚麼時候交換 x 和 y，位置仍然一樣？"]},
    magnets: {"title": ["Magnets can pull AND push!", "磁石可以拉，也可以推！"], "steps": [["N → ← S", "A bar magnet has a north pole and a south pole. Opposite facing poles attract: they pull toward each other.", "條形磁石有北極和南極。相對的異極會相吸，互相拉近。"], ["N ← → N", "Like facing poles repel. N facing N, or S facing S, pushes apart. Flipping a magnet swaps which end faces the other one.", "相對的同極會相斥。N 對 N 或 S 對 S 會互相推開。翻轉磁石，會改變朝向另一塊的末端。"], ["N → ← ?", "Use evidence for a mystery pole. If known N attracts its facing end, that end is S. A second test with known S checks your idea.", "用證據找神秘磁極。若已知的 N 吸引它相對的末端，那端就是 S。再用已知的 S 測試，檢查你的想法。"]], "takeaway": ["Our magnets stay aligned and cannot turn. The arrows show direction only, not force strength or travel distance. The hidden object is a bar magnet, not ordinary unmagnetised metal.", "模型中的磁石保持對齊，不能自行轉動。箭頭只顯示方向，不表示力的大小或移動距離。隱藏物件是條形磁石，不是普通未磁化金屬。"], "question": ["If both facing poles are changed to their opposites, will attraction become repulsion?", "如果兩個相對磁極同時換成相反磁極，吸引會變成排斥嗎？"]},
    measures: {"title": ["Inside or around?", "裏面，還是外圍？"], "steps": [["▦ 3 × 4 = 12", "Area counts the unit squares inside. A 3 by 4 rectangle holds 12 squares. We say 12 square units.", "面積計算裏面的單位方格。3 乘 4 的長方形有 12 格，即 12 平方單位。"], ["↔ 3 + 4 + 3 + 4 = 14", "Perimeter measures all the way around. The same rectangle needs 14 units of fence.", "周界量度繞外圍一圈。這個長方形需要 14 單位的圍欄。"], ["2 × 6  ↔  3 × 4", "Both examples hold 12 squares, but their perimeters are 16 and 14. Changing shape can change one measurement while keeping the other!", "兩個例子都有 12 格，但周界是 16 和 14。改變形狀，可以保持其中一項量度，卻改變另一項！"]], "takeaway": ["Area measures the inside in square units. Perimeter measures the edge in length units. These flat garden models ignore fence thickness and plant spacing.", "面積用平方單位量度內部；周界用長度單位量度外圍。平面花圃模型不計圍欄厚度和植物間距。"], "question": ["Can two rectangles use the same fence length but enclose different amounts of soil?", "兩個長方形能用相同長度的圍欄，卻圍出不同面積的泥土嗎？"]},
    keys: {"title": ["A feature can point the way!", "特徵可以帶路！"], "steps": [["8 → 4", "Look closely. An identification key asks about features you can observe, such as spots or antenna shapes.", "仔細看。檢索表會問你能觀察的特徵，例如斑點或觸角形狀。"], ["4 → 2 → 1", "Each fork gives two choices. Follow the matching one until a name remains. A wrong turn can lead to the wrong name: go back and check!", "每個分支有兩個選項。選吻合的一個，直到剩下一個名字。走錯分支可能找到錯誤名字：退回去檢查吧！"], ["❦ → ? → ❦", "A key only covers its own collection. Our imaginary beetles make a practice puzzle; real animals need an appropriate real-world key.", "檢索表只適用於它涵蓋的群組。我們用虛構甲蟲練習；真實動物需要適用的真實檢索表。"]], "takeaway": ["Use visible evidence, not guesses. Our three-feature key distinguishes eight invented beetles. It does not show which species evolved from which.", "使用看得見的證據，不要猜。三種特徵區分了八種虛構甲蟲，但不能顯示物種的演化關係。"], "question": ["Could you make a two-choice key for your toys? Which features would you use?", "你能為玩具製作每步兩個選項的檢索表嗎？你會用哪些特徵？"]},
    atoms: {
      title: ['Atoms are tiny building blocks!', '原子是微小的積木！'],
      steps: [
        ['H–H  +  O–O', 'Each letter stands for a kind of atom. A molecule is a group of atoms joined together. Count each kind separately.', '每個字母代表一種原子。分子是一組連在一起的原子，每種要分開數。'],
        ['2 H₂ + O₂ → 2 H₂O', 'Example: two hydrogen molecules and one oxygen molecule contain four H atoms and two O atoms. Two water molecules have those same counts!', '例子：兩個氫分子和一個氧分子，共有四個 H 和兩個 O 原子。兩個水分子的原子數目也一樣！'],
        ['H: 4 → 4    O: 2 → 2', 'A chemical reaction rearranges atoms. None of each kind should disappear or appear. Change how many whole molecules you use, not the atoms inside a molecule.', '化學反應重新排列原子，每種原子都不會憑空消失或出現。改變完整分子的數目，不改變一個分子裏面的原子。']
      ],
      takeaway: ['Count each kind of atom before and after. Equal counts are necessary, but do not tell us whether or how a real reaction will happen. These are picture puzzles, not instructions for mixing chemicals.', '比較前後每種原子的數目。數目相同是必要的，但不能告訴我們真實反應會否發生或如何進行。這是圖像謎題，不是混合化學品的指示。'],
      question: ['Why can adding one whole water molecule change both the H count and the O count?', '為甚麼增加一個完整水分子，H 和 O 的數目都會改變？']
    },
    packets: {
      title: ['A message can travel in pieces!', '訊息可以分成碎片旅行！'],
      steps: [
        ['3 1 4 2 → 1 2 3 4', 'Pieces may arrive out of order. Sequence information helps the receiver rebuild the original order.', '碎片可能不是按順序抵達。次序資訊幫接收方重組原本的順序。'],
        ['1 2 2 3 4 → 1 2 3 4', 'A repeated number can identify a duplicate. Deliver that data once. Two equal symbols with different numbers may both belong in the message.', '重複編號可以識別副本，同一份資料只送出一次。兩個相同符號若編號不同，都可能是訊息的一部分。'],
        ['1 2 ? 4 → ↻ 3', 'A gap reveals missing data. A reliable delivery system can arrange retransmission to recover it.', '缺口顯示有資料遺失。可靠傳送系統可以安排重傳，找回資料。']
      ],
      takeaway: ['Our toy protocol numbers whole packets. Real TCP numbers bytes and also uses acknowledgements, checksums and timers. Not all network protocols guarantee delivery. The brass tubes are story magic; this game sends no real messages.', '玩具協定為完整封包編號。真實 TCP 為位元組編號，也使用確認、檢查碼和計時器。不是所有網絡協定都保證送達。黃銅管是故事魔法；遊戲不會傳送真實訊息。'],
      question: ['If two pieces both show a star but have numbers 1 and 3, should you discard one?', '兩個碎片都是星星，但編號是 1 和 3，應該丟棄其中一個嗎？']
    },
    reflection: {
      title: ['Meet your mirror partner!', '找到你的鏡像伙伴！'],
      steps: [
        ['◆ · │ · ◇', 'Imagine folding the garden along the mirror line. Every gold point should land exactly on its blue partner.', '想像沿鏡線摺起花園。每個金點應該剛好落在它的藍色伙伴上。'],
        ['◆ ← │ → ◇', 'Partners sit on opposite sides, equally far from the line. Measure straight across at a right angle to the mirror line, even when the line slopes.', '伙伴在鏡線兩邊，離鏡線一樣遠。即使鏡線傾斜，也要沿着與鏡線成直角的方向量度。'],
        ['◆ → ◇ → ◆', 'Reflection keeps distances and size. Reflect the reflected pattern across the same line again, and it returns to the original!', '反射保持距離和大小。把鏡像沿同一條線再反射一次，就會回到原圖！']
      ],
      takeaway: ['This is reflection symmetry. Our gems mark points at tile centres. The silver centres stay fixed. The garden picture is decoration; the grid is our geometry model, not a simulation of light rays.', '這是反射對稱。寶石代表格子中心的點，銀格中心保持不動。花園圖片是裝飾；格子是幾何模型，不是光線模擬。'],
      question: ['What happens to a point that lies exactly on the mirror line?', '如果一個點剛好在鏡線上，反射後會在哪裏？']
    },
    insulation: {
      title: ['A jacket slows the journey of heat!', '外套讓熱慢一點離開！'],
      steps: [
        ['♨ → ❄', 'A warm lantern transfers heat to colder surroundings. Without a heater, it cools toward the surrounding temperature.', '溫暖晶燈把熱傳給較冷的環境。沒有加熱器，它逐漸冷卻，接近環境溫度。'],
        ['A │ B', 'To compare jackets fairly, use identical lanterns, starting temperatures, surroundings and times. Change only the jacket type or its thickness, one at a time.', '公平比較外套時，晶燈、起始溫度、環境和時間要相同。每次只改變外套種類或厚度其中一項。'],
        ['♨ ⇢ ▤ ⇢ ❄', 'Insulation resists heat transfer. In our model, a thicker jacket slows cooling more. The warmer final reading tells us which lantern lost less heat.', '隔熱層阻礙傳熱。本模型中，較厚外套更能減慢冷卻。最後讀數較暖，表示晶燈流失較少熱。']
      ],
      takeaway: ['Insulation supplies no heat and does not stop cooling forever. Our jacket numbers and simulated minutes illustrate the idea; real materials also depend on gaps, moisture and airflow. The glowing crystal is story magic.', '隔熱不提供熱，也不能永遠阻止冷卻。外套數值和模擬分鐘只是示意；真實材料也受空隙、水分和氣流影響。發光晶石是故事魔法。'],
      question: ['Would insulation help a cold drink stay cool in a warm room? Which way would heat move?', '隔熱能幫冷飲在暖房間保持冰涼嗎？熱會向哪邊流動？']
    },
    probability: {
      title: ['Chance is not a promise!', '有機會，不等於一定！'],
      steps: [
        ['♦ ♦ ♦ ●', 'Imagine 3 red gems and 1 blue gem. Each gem is equally likely, so red has a 3 out of 4 chance. Blue can still be picked!', '想像袋中有 3 顆紅寶石、1 顆藍寶石。每顆機會相同，紅色機會是四分之三，但仍然可以抽中藍色！'],
        ['♦ → bag → ♦ ●', 'Put the gem back and mix again. The bag has not changed, so the next draw has the same chances. A run of reds does not make blue due next.', '放回寶石再混合。袋子沒有改變，下一次機會也不變。連續抽到紅色，不代表下一次該輪到藍色。'],
        ['10 → 100 → 1000', 'A short tally may look surprising. Over many draws, the proportions tend toward the bag’s chances, but they do not have to get closer at every step.', '短期紀錄可能出乎意料。抽取很多次後，比例傾向袋子的理論機會，但不是每一步都一定更接近。']
      ],
      takeaway: ['Probability describes how likely an outcome is, not what must happen next. Our virtual gems are equally selectable, and each is replaced. Your design and explanation earn the sigil, never lucky draws.', '概率描述結果有多大機會，不是預告下一次一定發生甚麼。虛擬寶石每顆被抽中的機會相同，而且每次放回。設計和解釋讓你獲得符印，不靠運氣。'],
      question: ['If a bag has equal red and blue gems and you draw red three times, which colour is more likely next when each gem is replaced?', '袋中紅藍寶石數量相同，每次抽後放回。連續抽到三次紅色，下一次哪色機會較大？']
    },
    strata: {
      title: ['Read the rocks like a story!', '像故事一樣閱讀岩石！'],
      steps: [
        ['▱ → ▱▱ → ▱▱▱', 'Sediment settles in layers. Imagine stacking blankets: the first one stays underneath each new blanket.', '沉積物一層一層堆起來。想像疊毛毯：第一張留在下面，新毛毯鋪在上面。'],
        ['↑ ▱ ▱ ↓', 'In an undisturbed rock column, the lower layers formed earlier than those above. This rule helps us put events in order.', '未受擾動的岩層中，下層比上層更早形成。這個規律幫我們排列事件先後。'],
        ['A → ◆ → B', 'Example: an event after A but before B belongs between them. Knowing which came first does not tell us how many years ago it happened.', '例子：事件發生在 A 之後、B 之前，就放在兩者之間。知道先後，不等於知道發生在多少年前。']
      ],
      takeaway: ['This is relative dating. Our model has no overturned layers or missing deposits. The fossil drawings identify samples; they are not clocks. The treasure marker belongs to our imaginary story.', '這是相對定年。本模型沒有倒轉岩層或缺失沉積。化石圖案用來辨認樣本，不是時鐘。寶藏標記屬於我們的幻想故事。'],
      question: ['If another layer settles on top, is it older or younger than the layer underneath?', '如果頂部再沉積一層，它比下面的一層更早還是更晚形成？']
    },
    pulleys: {
      title: ['Less force, a longer pull!', '拉力較小，拉繩較長！'],
      steps: [
        ['↓ ⇄ ↑', 'A fixed pulley changes direction: pull the rope down and the chest goes up. It does not reduce the ideal force needed.', '定滑輪改變方向：向下拉繩，寶箱向上升。它不會減少理想模型所需的拉力。'],
        ['│ ◯ │', 'Two rope sections hold our movable pulley. They share the load, so each needs only half the force. The other fixed wheel lets you pull downward.', '兩段繩支撐動滑輪，共同分擔負重，所以每段只需一半拉力。另一個定滑輪讓你向下拉。'],
        ['2 m ↓ → 1 m ↑', 'Example: to lift a chest 1 metre with two supporting sections, pull 2 metres of rope. Half the force needs twice the distance!', '例子：兩段繩支撐時，讓寶箱升高 1 米，要拉 2 米繩。一半拉力需要兩倍距離！']
      ],
      takeaway: ['Pulleys trade force for distance; they do not create free energy. Our ideal model leaves out friction and the weight of ropes and wheels. Real cranes need extra force and careful design.', '滑輪用較長距離換取較小拉力，不會產生免費能量。本理想模型忽略摩擦、繩和滑輪的重量。真實吊機需要額外拉力和仔細設計。'],
      question: ['If two rope sections lift a chest 2 metres, how much rope must you pull?', '兩段繩支撐寶箱，要升高 2 米，你需要拉多少米繩？']
    },
    moonphases: {
      title: ['One Moon, changing views!', '同一個月亮，不同的景象！'],
      steps: [
        ['☀ → ◐', 'The Moon reflects sunlight. Outside an eclipse, the Sun lights half of it. The Moon does not switch its own light on and off.', '月亮反射陽光。日月食以外，太陽照亮它的一半。月亮不是自己開燈或關燈。'],
        ['🌑 → 🌓 → 🌕', 'As the Moon travels around Earth, we see different amounts of its sunlit half. From new to full, the bright part grows: waxing.', '月亮繞地球運行，我們看見受光一半的不同比例。從新月到滿月，亮的部分增加，稱為漸盈。'],
        ['🌕 → 🌗 → 🌑', 'After full Moon, the bright part shrinks: waning. Our north-up view shows waxing on the right and waning on the left. In the real sky, the view can look rotated.', '滿月之後，亮的部分減少，稱為漸虧。本模型北方朝上，所以盈月右亮、虧月左亮。真實天空中的景象可能旋轉。']
      ],
      takeaway: ['Ordinary phases are changing views, not Earth’s shadow. The Moon’s tilted orbit means eclipses do not happen every month. Our eight stops are a simplified model, not a calendar.', '普通月相是觀看角度改變，不是地球的影子。月亮軌道傾斜，所以不是每月都有日月食。八個停點是簡化模型，不是曆法。'],
      question: ['Two Moons both look half bright. How could you tell whether the bright part is growing or shrinking?', '兩個月相都像半亮，怎樣分辨亮的部分正在增加還是減少？']
    },
    compression: {
      title: ['Keep every rune, write fewer repeats!', '保留每個符文，少寫重複！'],
      steps: [
        ['☀ ☀ ☀ → ☀ × 3', 'Example: three neighbouring Sun runes can be stored as Sun and a count of 3. This is a run: identical symbols next to each other.', '例子：三個相鄰太陽符文，可記成太陽和數量 3。這就是一段遊程：相鄰相同的符號。'],
        ['☾ × 2 → ☾ ☾', 'To unpack, write that many copies. Keep the order of the pairs. Restoring every original rune exactly is called lossless compression.', '解開時，按數量寫回符文，保留配對次序。能完整還原每個原符文，稱為無損壓縮。'],
        ['☀ ☾ ☀ → 3 × 2', 'Our model charges 2 slots per pair. Three alternating runes need 3 raw slots but 6 packed slots! Runs help most when neighbours repeat many times.', '本模型每組配對佔 2 格。三個交替符文原本只佔 3 格，打包卻佔 6 格！相鄰符文重複很多次時，遊程才較有幫助。']
      ],
      takeaway: ['This is run-length encoding. It can shrink data, tie, or grow it. Our slots are a simplified storage rule; compression does not make a message secret.', '這是遊程編碼，可以縮小資料、保持大小或令它變大。格數是簡化儲存規則；壓縮不會讓訊息保密。'],
      question: ['Which is easier to pack: six identical runes, or six alternating runes? Why?', '六個相同符文，還是六個交替符文，哪個較容易打包？為甚麼？']
    },
    solutions: {
      title: ['Dissolved does not mean gone!', '溶解了，不是消失了！'],
      steps: [
        ['◆ → • •', 'Crystals spread through the water when they dissolve. We draw tiny dots to help you imagine it. The material is still there, even when you cannot see separate crystals.', '晶體溶解時，物質分散在水中。我們畫小點幫你想像。即使看不見獨立晶體，物質仍然存在。'],
        ['2 / cup', 'Our imaginary Moon crystals have a limit: 2 units per cup at this temperature. At the limit, the solution is saturated. Adding extra crystals leaves solid behind after enough time.', '虛構月晶有上限：在這個溫度，每杯水 2 份。達到上限，就是飽和。再加晶體，等待足夠時間後仍有固體剩餘。'],
        ['💧 + 💧', 'More water gives more room for crystals to dissolve. Stirring can make dissolving faster, but does not raise the limit. Different real substances have different limits.', '更多水讓更多晶體可以溶解。攪拌可加快溶解，但不提高上限。不同真實物質的上限各有不同。']
      ],
      takeaway: ['A clear solution can be saturated too! Our fixed-temperature numbers and enlarged dots are a simplified model, not a real crystal recipe.', '清澈溶液也可以是飽和的！固定溫度的數字和放大小點只是簡化模型，不是真實晶體配方。'],
      question: ['If the last crystal disappears, can you tell just by looking whether more could dissolve?', '最後一塊晶體溶解了，只靠看，能知道是否還可以溶解更多嗎？']
    },
    fractions: {
      title: ['Different pieces, the same amount!', '碎片不同，面積相同！'],
      steps: [
        ['1 / 2', 'The bottom number counts equal parts in a whole. The top number counts the parts we choose. One of two equal parts is one half.', '下面的數字是整體的等份數，上面的數字是選取的份數。兩等份中的一份，就是二分之一。'],
        ['1/2 = 2/4', 'Example: split each half into two equal pieces. One glowing half becomes two glowing quarters. The glowing area has not changed!', '例子：把每一半再分成兩等份。一份發光的二分之一，變成兩份發光的四分之一。發光面積沒有改變！'],
        ['2/4 = 4/8', 'These are equivalent fractions: different names for the same number. With the same-sized whole, they cover the same area. More pieces can mean smaller pieces, not more treasure.', '這些是等值分數：同一個數的不同名稱。整體大小相同時，它們蓋住相同面積。碎片更多，可以只是每片更小，不是寶藏更多。']
      ],
      takeaway: ['Keep the whole the same size when comparing areas. Multiplying both fraction numbers by the same positive whole number gives an equivalent fraction.', '比較面積時，整體大小要相同。把分子和分母同乘一個正整數，就得到等值分數。'],
      question: ['If you split every glowing and unlit tile in two, does the fraction of glowing area change?', '如果把每塊發光和未發光的碎片都分成兩半，發光面積佔整體的分數會改變嗎？']
    },
    pollination: {
      title: ['A tiny delivery connects flowers!', '小小傳送，連起花朵！'],
      steps: [
        ['✿ ••• → 🐝', 'Anthers make pollen. When a bee visits, some grains can stick to its body. Pollen is not nectar: nectar is a sugary liquid the bee may drink.', '花藥產生花粉。蜜蜂到訪時，一些花粉可以黏在牠身上。花粉不是花蜜；花蜜是蜜蜂可能飲用的含糖液體。'],
        ['🐝 ••• → ✿', 'When pollen reaches a flower’s stigma, that transfer is pollination. In our apple orchard, we choose a different compatible variety flowering at the same time.', '花粉到達花朵的柱頭，這個傳送就是傳粉。在這個蘋果園，我們選另一個相容、同期開花的品種。'],
        ['✿ → … → 🌱', 'Fertilization is a later step. Successful pollination can help seeds develop, but a delivery does not guarantee a fruit. Our chest opening is story magic!', '受精是之後的步驟。成功傳粉有助種子發育，但送達花粉不保證結果。寶箱打開是故事魔法！']
      ],
      takeaway: ['Different plants have different needs. Some can use their own pollen, and wind can carry pollen too. Our three apple varieties are selected compatible examples, not a rule for every flower.', '不同植物需要不同。有些可用自己的花粉，風也能傳送花粉。這三種蘋果是選定的相容例子，不是所有花的規則。'],
      question: ['If pollen lands on a petal, has it reached the stigma yet?', '花粉落在花瓣上，是否已經到達柱頭？']
    },
    buoyancy: {
      title: ['Heavy does not always mean sinking!', '重的東西不一定下沉！'],
      steps: [
        ['⚖ ÷ ▣', 'A sealed capsule has mass and takes up space. Mass divided by its whole outer volume is its average density. The air inside counts as part of that space!', '密封貨艙有質量，也佔據空間。質量除以整個外部體積，就是平均密度。裡面的空氣也佔這些空間！'],
        ['3 ÷ 4 < 1', 'Example: 3 kg in 4 litres is less dense than our water at 1 kg per litre, so it floats at the surface. Put the same 3 kg in only 2 litres: it sinks.', '例子：3 公斤放在 4 公升中，密度比每公升 1 公斤的水小，所以浮在水面。同樣 3 公斤，體積只有 2 公升，就會下沉。'],
        ['3 ÷ 3 = 1', 'Example: 3 kg in 3 litres matches the water’s density. Fully underwater, it can stay without rising or sinking. Matching density is different from floating with part above the surface.', '例子：3 公斤、3 公升，密度與水相同。完全浸在水中時，可以停留而不上浮或下沉。密度相等，與部分露出水面地浮着不同。']
      ],
      takeaway: ['Compare average density with the fluid. Our sealed-capsule model ignores leaks, waves and tipping. The water is fixed at 1 kg/L; other fluids can give different results.', '比較平均密度與液體密度。本密封貨艙模型忽略漏水、波浪和翻側。水固定為每公升 1 公斤；換另一種液體，結果可能不同。'],
      question: ['Two capsules have the same mass. Could one float and the other sink? What could be different?', '兩個貨艙質量相同，會不會一個浮起、一個下沉？甚麼可能不同？']
    },
    maze: {
      title: ['The cheapest path can take more steps!', '多走幾段，也可能更省！'],
      steps: [
        ['S → A → T', 'A map can be a network. Rooms are dots called vertices; passages are links called edges. Each number is the cost of using that passage.', '地圖可以是一個網絡。房間是稱為頂點的點，通道是稱為邊的連線。每個數字是走那條通道的成本。'],
        ['2 + 3 = 5', 'Example: a passage costing 2 followed by one costing 3 uses 5 energy. Add every passage you travel through.', '例子：先走成本 2 的通道，再走成本 3 的通道，共用 5 能量。把經過的每條通道成本相加。'],
        ['2 + 2 + 1 < 4 + 4', 'Example: three passages can cost 5 while two cost 8. The weighted shortest path has the smallest total, even if it takes more passages!', '例子：三條通道可以只用 5，兩條卻用 8。加權最短路徑的總成本最小，即使要走更多通道！']
      ],
      takeaway: ['Compare total cost, not how short a line looks. Our energy numbers are made up and stay fixed. Real route planners may use distance or time instead.', '比較總成本，不是線看起來有多短。遊戲的能量數字是虛構且固定的。真實路線規劃可以改用距離或時間。'],
      question: ['Would you choose costs 1 + 1 + 1, or 2 + 2? Why?', '你會選成本 1 + 1 + 1，還是 2 + 2？為甚麼？']
    },
    foodchains: {
      title: ['Follow the food energy!', '跟着食物能量走！'],
      steps: [
        ['☀ → 🌿', 'Grass uses sunlight to make food. Oak leaves and tiny phytoplankton do this too. They are producers: the start of our three chains.', '草利用陽光製造養分。橡樹葉和微小的浮游植物也會這樣做。它們是生產者，是這三條食物鏈的起點。'],
        ['🌿 → 🐇 → 🦊', 'Example: a rabbit eats grass; a fox can eat the rabbit. Energy passes with the food. The arrow points to the eater, not the food it wants!', '例子：兔吃草，狐狸可以吃兔。能量隨食物傳遞。箭頭指向吃東西的生物，不是它想吃的食物！'],
        ['🌳 → 🐛 → 🐦', 'An oak leaf feeds a caterpillar, and a blue tit can eat the caterpillar. In the ocean, phytoplankton feed krill, and blue whales eat krill. Different places have different links.', '橡樹葉供毛毛蟲進食，藍山雀可以吃毛毛蟲。在海洋，磷蝦吃浮游植物，藍鯨吃磷蝦。不同地方有不同連繫。']
      ],
      takeaway: ['A food chain shows one route for energy. Real organisms can have several foods and predators, forming food webs. Our short examples leave out decomposers and many other links; they do not predict animal numbers.', '食物鏈顯示能量的一條路線。真實生物可能有多種食物和捕食者，形成食物網。這些短例子省略了分解者和很多其他連繫，也不能預測動物數量。'],
      question: ['If you drew a rabbit eating grass, which way should your energy arrow point?', '畫出兔吃草時，能量箭頭應該指向哪一邊？']
    },
    signal: {
      title: ['A small check can reveal a change!', '一個小檢查，可以揭示改變！'],
      steps: [
        ['1 0 1 1 | 1', 'Example: three message lamps are lit. Add one lit checking lamp: four is even. That extra lamp is called a parity bit.', '例子：三盞訊息燈亮着。加上一盞亮的檢查燈，四就是偶數。這個額外位元稱為同位元（parity bit）。'],
        ['4 → 3 · ⚠', 'Change one lamp and the total becomes odd. The detector sounds an alarm! It knows something changed, but not which lamp.', '改變一盞燈，總數就變成奇數。偵測器會響起警報！它知道有改變，卻不知道是哪盞燈。'],
        ['4 → 3 → 2 · ✓', 'Change two different lamps and the total is even again. No alarm, even though the message changed! A passed check is not proof that all is correct.', '改變兩盞不同的燈，總數又變回偶數。訊息變了，卻沒有警報！通過檢查不代表完全正確。']
      ],
      takeaway: ['One parity bit detects an odd number of flipped bits. An even number can go unnoticed. It cannot locate or repair the error. Real systems can use stronger checks. The original row in our experiment helps you compare; real receivers usually cannot see it.', '單個同位元能偵測奇數個位元翻轉；偶數個可能不被發現。它不能找出或修復錯誤。真實系統可以使用更強的檢查。實驗中的原始燈號方便你比較；真實接收者通常看不到它。'],
      question: ['What would happen if three different lamps changed? Would the total stay even?', '如果三盞不同的燈改變，會怎樣？總數還會是偶數嗎？']
    },
    gears: {
      title: ['Gears pass a turn along!', '齒輪把轉動傳下去！'],
      steps: [
        ['⚙ ↻  ↺ ⚙', 'Two touching gears push each other’s teeth. When one turns clockwise, the other turns anticlockwise.', '兩個接觸的齒輪會推動對方的齒。一個順時針轉，另一個就逆時針轉。'],
        ['12 → 24 · 1 → ½', 'Example: the driver has 12 teeth and the output has 24. The driver turns once while the bigger output turns half a turn. Fewer output teeth makes it faster.', '例子：主動輪有 12 齒，輸出輪有 24 齒。主動輪轉一圈，較大的輸出輪就轉半圈。輸出輪的齒數較少時，轉得較快。'],
        ['↻ ⚙ ↺ ⚙ ↻', 'A middle gear reverses the direction again. The final wheel now turns the same way as the driver. Its speed still depends on the first and last gears.', '中間齒輪把方向再反轉一次。最後的輪現在跟主動輪同方向轉。最後速度仍然取決於第一個和最後一個齒輪。']
      ],
      takeaway: ['Gear size and the number of connections solve different problems: speed and direction. Our ideal model leaves out friction, load and motor power. Real gears must fit and line up carefully.', '齒輪大小和接觸次數解決不同問題：速度與方向。理想模型省略了摩擦、負載和馬達功率。真實齒輪必須合適並仔細對準。'],
      question: ['Keep the first and last wheels unchanged. If you add one middle gear, what changes: speed, direction, or both?', '第一個和最後一個輪不變。加入一個中間齒輪後，速度、方向，還是兩者都會改變？']
    },
    fox: {
      title: ['A program is a plan the fox can follow!', '程式是狐狸能跟着做的計劃！'],
      steps: [
        ['🦊 → → ↑ → ◆', 'Put commands in order. The fox follows the first arrow, then the next. This step-by-step plan is an algorithm.', '把指令排好次序。狐狸先跟第一個箭頭，再跟下一個。這個逐步執行的計劃就是演算法。'],
        ['→ → → = [→ ×3]', 'Repeat does the same action again. In this example, Right repeated three times means three steps right, not a jump.', '重複會把同一動作再做一次。例子中，向右重複三次，就是逐步向右走三步，不是跳過去。'],
        ['🦊 → ♣ · ↶ · 🦊 ↑ → ◆', 'A wrong step is a clue. Watch where the fox stops, change your instructions, then test again. This is debugging!', '走錯一步也是線索。看看狐狸停在哪裡，修改指令，再試一次。這就是除錯！']
      ],
      takeaway: ['Computers follow precise instructions. Our arrows use screen directions; Repeat repeats just one movement. Longer programs can repeat whole groups of actions. You can reach a goal with different working programs.', '電腦會按照明確指令執行。這裡的箭頭依畫面方向移動；「重複」只重複一個動作。更長的程式可以重複整組動作。不同的可行程式也能到達同一目標。'],
      question: ['Would Right, then Up always follow the same path as Up, then Right? What if a hedge is in the way?', '先右後上，跟先上後右，路線總是一樣嗎？如果途中有樹籬呢？']
    },
    shadows: {
      title: ['Shadows tell us where light is!', '影子告訴我們光在哪裡！'],
      steps: [
        ['☀ → ▣ → ▰', 'Light travels towards the pillar. The stone blocks it, leaving a shadow on the other side.', '光向石柱照過來。石頭擋住光，另一邊就留下影子。'],
        ['☀ → ▣ → ▰', 'Example: light from the east makes a shadow towards the west. Moving the light changes the shadow’s direction.', '例子：光從東方照來，影子就指向西方。移動光，影子的方向也會改變。'],
        ['☀ ↑ → ▰   ☀ ↓ → ▰▰▰', 'For the same upright pillar on flat ground, higher light makes a shorter shadow. Lower light makes a longer one.', '同一根直立石柱放在平地上，光越高，影子越短；光越低，影子越長。']
      ],
      takeaway: ['A shadow is a place where an object blocks light. Our game moves a virtual light freely. Outdoors the Sun’s apparent position changes as Earth turns; this model does not simulate a day or tell the time.', '物體擋住光的地方，就形成影子。遊戲中可以自由移動虛擬光源。戶外，地球轉動令太陽看起來改變位置；這個模型沒有模擬一天，也不能報時。'],
      question: ['Keep the light on the same side, but raise it. Will the shadow change direction, length, or both?', '光保持在同一邊，但把它升高。影子會改變方向、長短，還是兩者都會改變？']
    },
    balance: {
      title: ['Equal means the same value!', '相等，就是數值相同！'],
      steps: [
        ['◆ = 4', 'A gem can stand for a hidden number. If one gem balances four blocks, its value is four.', '寶石可以代表隱藏數字。如果一顆寶石跟四塊方塊平衡，它的數值就是四。'],
        ['◆ + 2 = 6 → ◆ = 4', 'Some blocks are already on the gem side. In this example, two plus four makes six!', '寶石那邊已經有一些方塊。這個例子中，二加四就是六！'],
        ['◆ + ◆ = 8 → ◆ = 4', 'Two identical gems share the total equally. Half of eight is four. Each gem is four.', '兩顆相同寶石平分總數。八的一半是四，所以每顆都是四。']
      ],
      takeaway: ['The equals sign is like a level balance: both sides have the same value. Test your answer by putting it back in the puzzle. Our moving scale shows the totals for your guess; it does not change a real gem.', '等號就像水平天平：兩邊數值相同。把答案放回題目，就能檢查。模型天平顯示你猜的數字所產生的總數，不是改變真實寶石。'],
      question: ['If a gem plus three blocks equals seven blocks, what is the gem’s value?', '如果一顆寶石加三塊方塊等於七塊方塊，寶石的數值是多少？']
    },
    light: {
      title: ['Light colours add together!', '光的顏色可以相加！'],
      steps: [
        ['🔴 + 🟢 → 🟡', 'Red and green light shining on the same white screen can look yellow. You discovered a new colour by adding light!', '紅光和綠光照在同一片白色屏幕上，可以看起來是黃色。加上光，就發現新顏色！'],
        ['🔴 + 🔵 → 🟣 · 🟢 + 🔵 → 🩵', 'The other pairs make magenta and cyan. Switching one lamp off changes the mixture again.', '另外兩種配搭會產生洋紅和青色。關掉一盞光燈，混合結果又會改變。'],
        ['🔴 + 🟢 + 🔵 → ⚪', 'With the three lights balanced, red, green and blue together look white. With every lamp off, the screen is dark.', '三種光強度配合時，紅、綠、藍一起會看起來是白色。全部關掉，屏幕就變暗。']
      ],
      takeaway: ['This is additive colour mixing: adding light. Screens use red, green and blue light too. Paint and ink mix differently. Our virtual lamps have fixed strengths; real colours depend on the lamps and surface.', '這叫加色混合：把光相加。顯示屏也會用紅、綠、藍光。顏料和墨水的混合方式不同。虛擬光燈強度固定；真實顏色會受光燈和表面影響。'],
      question: ['All three lamps are on. If you switch off blue, what colour will remain?', '三盞光燈都開着。如果關掉藍光，會留下甚麼顏色？']
    },
    sort: {
      title: ['Compare, swap, put in order!', '比較、交換、排好次序！'],
      steps: [
        ['3  1  2 → 1  3  2', 'Example: smallest first. Compare the numbers. Swap 3 and 1 to put the smallest at the left.', '例子：由小到大。比較數字，把 3 和 1 交換，讓最小的在左邊。'],
        ['1  3  2 → 1  2  3', 'Now swap 3 and 2. Read every neighbouring pair: the numbers never go down. Sorted!', '再把 3 和 2 交換。逐對看相鄰數字，數字沒有變小。排好了！'],
        ['1  1  2  3   ↔   3  2  1  1', 'Equal values may stay together. A largest-first rule changes the direction. The rule tells us which order to use.', '相同數值可以並排。如果規則是由大到小，方向就反過來。規則告訴我們該用哪種次序。']
      ],
      takeaway: ['Sorting arranges a list by a rule. Computers follow step-by-step sorting methods called algorithms. This game lets you choose your own swaps; you do not need to find the fewest moves.', '排序把一列資料按規則排列。電腦會按照逐步的方法排序，這些方法叫演算法。本遊戲讓你自己選擇交換方法，不需要追求最少步數。'],
      question: ['To arrange books from shortest to tallest, which book would you put at the left first?', '要把書本由矮到高排列，你會先把哪本放在最左邊？']
    },
    water: {
      title: ['Different forms, still water!', '形態不同，仍然是水！'],
      steps: [
        ['❄ → 💧 → · · ·', 'Warmth can melt ice into liquid water and help water evaporate into a gas. Evaporation can happen without boiling.', '加暖可以讓冰融化成液態水，也能幫助水蒸發成氣體。不沸騰也能蒸發。'],
        ['· · · → 💧 → ❄', 'Cooling water vapour can make liquid water: condensation. Cooling liquid water enough makes ice: freezing.', '冷卻水蒸氣可以變回液態水，叫凝結。液態水冷卻到足夠程度會結冰，叫凝固。'],
        ['❄ = H₂O    💧 = H₂O', 'The form changes, but the substance is still water. Water vapour is invisible; our dots are only a model.', '形態改變了，但物質仍然是水。水蒸氣看不見；圓點只是模型。']
      ],
      takeaway: ['Ice is solid, water can be liquid, and water vapour is gas. Real changes take time. Clouds contain tiny liquid droplets or ice crystals, not visible water vapour.', '冰是固態，水可以是液態，水蒸氣是氣態。真實變化需要時間。雲含有微小水滴或冰晶，不是看得見的水蒸氣。'],
      question: ['Water drops appear on the outside of a cold glass. Did they come through the glass, or from water vapour in the air?', '冷杯外面出現水珠。它們穿過杯子而來，還是來自空氣中的水蒸氣？']
    },
    logic: {
      title: ['Little rules can make big decisions!', '小規則，也能作出大決定！'],
      steps: [
        ['A ✓ + B ✓ → AND ✓', 'AND means both. The bridge opens only when A and B are both present.', 'AND（且）表示兩者都要有。只有 A 和 B 都在，橋才打開。'],
        ['A ✓ or B ✓ → OR ✓', 'OR means at least one. A alone works, B alone works, and both together work too!', 'OR（或）表示至少一個。只有 A、只有 B，或兩個都有，都可以！'],
        ['A ✓ → NOT ✕    A ✕ → NOT ✓', 'NOT turns one answer around. If A is present the bridge closes; if A is absent it opens.', 'NOT（非）把一個答案反轉。有 A 就關橋，沒有 A 就開橋。']
      ],
      takeaway: ['Computers use true and false rules to make decisions. In this game a gem is either present or absent. Your test rows are a truth table: evidence for every possible input.', '電腦會用真和假的規則作決定。遊戲中的寶石只有「有」和「沒有」兩種狀態。你的測試紀錄就是「真值表」：記下每個可能輸入的結果。'],
      question: ['A door needs a ticket AND a key. Would a key by itself be enough?', '一道門需要門票「且」需要鑰匙。只有鑰匙夠不夠？']
    },
    hash: {
      title: ['Different codes, same little label!', '不同密碼，相同小標籤！'],
      steps: [
        ['1234 → 1 + 2 + 3 + 4 → 10 → 0', 'Example: add the four digits. Keep only the last digit of the total: 0.', '例子：把四個數字相加，只留下總和的個位數：0。'],
        ['4321 → 4 + 3 + 2 + 1 → 10 → 0', 'Swap the digits around. This different code also gets the label 0!', '把數字次序調換。這組不同的密碼也得到標籤 0！'],
        ['1234 ≠ 4321     0 = 0', 'Different inputs with the same hash are a collision. Using the same code twice does not count.', '不同輸入得到相同雜湊值，就叫「碰撞」。重複同一組密碼不算碰撞。']
      ],
      takeaway: ['A hash is a label made by a rule. This gate checks the label, so more than one code can open it. Our tiny teaching hash is not a safe real lock.', '雜湊值是按照規則算出的小標籤。大門只檢查標籤，所以不止一組密碼能開門。這個簡單的教學雜湊不能保護真正的門鎖。'],
      question: ['Can you find two different codes whose digits add to the same total?', '你能找出兩組不同密碼，讓數字相加的總和一樣嗎？']
    },
    cipher: {
      title: ['A wheel can hide a message!', '轉輪可以把訊息藏起來！'],
      steps: [
        ['A B C D E F …', 'Example: set a shift of 3. Every letter moves forward three places.', '例子：設定移動 3 格。每個字母都向前移動三個位置。'],
        ['A → D     B → E     C → F', 'Use the same shift for every letter. ABC becomes DEF.', '每個字母都移動相同格數。ABC 就變成 DEF。'],
        ['D → A     E → B     F → C', 'To read the secret, move back three places. After Z, the wheel wraps around to A.', '要讀出秘密，就往回移動三格。轉輪上的 Z 之後會接回 A。']
      ],
      takeaway: ['This is a Caesar cipher: a shared letter-shifting rule. It is fun for puzzles, but easy to try all the shifts, so it cannot protect real secrets.', '這叫「凱撒密碼」：大家共用一個移動字母的規則。它適合解謎，但別人很容易試完所有格數，所以不能保護真正的秘密。'],
      question: ['With a shift of 1, what does Z become?', '向前移動 1 格，Z 會變成甚麼？']
    },
    binary: {
      title: ['On and off can tell a number!', '亮與暗，也能說出數字！'],
      steps: [
        ['8     4     2     1', 'Each lamp has a value. From left to right: 8, 4, 2, 1.', '每盞燈都有數值。由左至右是 8、4、2、1。'],
        ['○     ●     ○     ●', 'Example: turn on the lamps worth 4 and 1. Their total is 5.', '例子：點亮數值 4 和 1 的燈，加起來就是 5。'],
        ['0     1     0     1   =   5', 'Write 1 for on and 0 for off. That makes the binary number 0101.', '亮燈寫 1，熄燈寫 0，就得到二進制數字 0101。']
      ],
      takeaway: ['Binary uses only 0 and 1. The position tells you each 1’s value. Add the values of the lit lamps to read the number.', '二進制只用 0 和 1。位置決定每個 1 的數值。把亮燈的數值加起來，就能讀出數字。'],
      question: ['What total would you get if all four lamps were on?', '如果四盞燈全部亮起，總和會是多少？']
    },
    levers: {
      title: ['Distance helps a small load balance!', '距離能幫小砝碼取得平衡！'],
      steps: [
        ['2 × 3     ▲     3 × 1', 'Example: two blocks sit three spaces left of the pivot. Three blocks sit one space right.', '例子：左邊兩個砝碼離支點三格；右邊三個砝碼離支點一格。'],
        ['6     ▲     3', 'Compare blocks × distance. The left turning effect is 6; the right is only 3. Left tips down.', '比較「砝碼數量 × 距離」。左邊轉動作用是 6，右邊只有 3，左邊會下沉。'],
        ['2 × 3  =  3 × 2', 'Move the right load out to two spaces. Both sides now make 6, so the beam stays level.', '把右邊砝碼移到離支點兩格。兩邊都得到 6，橫樑就保持水平。']
      ],
      takeaway: ['Both weight and distance matter! A lighter load farther from the pivot can balance a heavier load closer in. Our game uses identical blocks and ignores the beam’s weight.', '重量和距離都重要！較輕的砝碼放遠一點，也能平衡靠近支點的重砝碼。遊戲使用相同砝碼，並忽略橫樑本身的重量。'],
      question: ['If you use fewer blocks, should you move them closer to the pivot or farther away?', '如果減少砝碼，要把它們移近支點，還是移遠一點？']
    },
    mixtures: {
      title: ['Choose a tool for each material!', '按材料特性，選出合適工具！'],
      steps: [
        ['🧲  ←  Fe', 'A magnet attracts the iron in our sample. The sand stays behind.', '磁鐵會吸走樣本中的鐵，沙則留下。'],
        ['🪨  │  💧 →', 'A paper filter catches sand. Water and dissolved salt pass through together.', '濾紙截留沙。水和已溶解的鹽會一起穿過濾紙。'],
        ['💧 ↑     ◇', 'When water evaporates into the air, salt stays behind. The water has changed place, not vanished!', '水蒸發進入空氣後，鹽會留下。水只是去了別處，沒有消失！']
      ],
      takeaway: ['Different materials behave differently. That lets us separate a mixture. A filter cannot catch dissolved salt. These are pretend experiments; real separation may be incomplete.', '不同材料有不同特性，讓我們能把混合物分開。濾紙不能截留已溶解的鹽。這是虛擬實驗；真實的分離未必完全。'],
      question: ['Why would filtering salty water still leave you with salty water?', '為甚麼鹽水經過濾紙後，仍然是鹽水？']
    },
    seeds: {
      title: ['Sprouting and growing need different things!', '發芽和長大，需要的條件不一樣！'],
      steps: [
        ['🫘 + 💧 → 🌱', 'In our bean model, a moist seed can sprout with suitable warmth and air. A dry seed cannot sprout.', '在這個豆類模型中，種子在濕潤、溫暖且有空氣的環境能發芽；乾燥的種子不能發芽。'],
        ['🌱 + ☀ → 🌿', 'A bean can start sprouting in darkness using stored food. Later, its leaves need light to make food and grow healthily.', '豆子能靠儲存的養分在黑暗中開始發芽。之後，葉子需要光來製造養分，才能健康生長。'],
        ['A: 💧 ☀     B: 💧 ☾', 'To test light fairly, change only the light. Keep moisture, warmth, starting age and time the same.', '要公平比較光的影響，就只改變光照，保持濕度、溫度、起始生長階段和時間相同。']
      ],
      takeaway: ['A fair test changes one thing at a time. Our beans show that starting to sprout is different from growing healthy leaves. Other kinds of seeds can have different needs.', '公平測試每次只改變一個條件。豆子的例子告訴我們：開始發芽和長出健康葉子並不一樣。其他種類的種子，需求可能不同。'],
      question: ['If you change both water and light, can you tell which one caused the result?', '如果同時改變水分和光照，你能知道是哪一個造成結果嗎？']
    },
    mist: {
      title: ['Each clue can shrink the search!', '每個提示，都能縮小搜尋範圍！'],
      steps: [
        ['1  2  3  [4]  5  6  7  8', 'Example: a boat is in cave 6. You do not know that yet! Start near the middle: cave 4.', '例子：船藏在洞穴 6，但你還不知道！先從中間附近的洞穴 4 開始。'],
        ['×  ×  ×  ×  5  6  7  8', 'The clue says “higher than 4”. You can rule out 1, 2, 3 and 4 together.', '提示說「比 4 大」。你可以一次排除 1、2、3、4。'],
        ['5  [6 ⚓]  7  8', 'Try the middle of what remains. Cave 6 finds the boat in this example!', '再試剩餘範圍的中間附近。這個例子在洞穴 6 就找到船了！']
      ],
      takeaway: ['This strategy is called binary search. When numbers are in order, checking the middle lets a higher/lower clue remove about half the choices.', '這個方法叫「二分搜尋」。數字依次排列時，檢查中間位置，就能利用「更大／更小」提示排除大約一半選項。'],
      question: ['Why might a middle cave give you more useful information than the very first cave?', '為甚麼先試中間的洞穴，通常比先試第一個更有幫助？']
    },
    circuits: {
      title: ['A lamp needs a complete loop!', '燈需要一條完整迴路！'],
      steps: [
        ['+ ── / ── 💡 ── −', 'An open switch leaves a gap. With no complete path through the lamp, it stays off.', '斷開的開關留下缺口。經過燈的通路不完整，燈就不會亮。'],
        ['+ ────── 💡 ── −', 'Close the switch. The path now goes from one battery terminal through the lamp to the other terminal.', '閉合開關後，通路從電池一端經過燈，接回另一端。'],
        ['A → 💡     B → 💡     C → A + B', 'A and B control separate branches. The shared switch C can interrupt both branches at once.', 'A 和 B 各自控制一條支路。共用開關 C 可以同時切斷兩條支路。']
      ],
      takeaway: ['Follow the whole path, not just the switch beside a lamp. A branch can work while another is open, but a gap in their shared path stops both. This game shows on/off, not brightness.', '要檢查整條通路，不只看燈旁的開關。一條支路斷開，另一條仍可接通；但共用通路斷開，兩盞燈都會熄滅。遊戲只模擬亮或暗，不模擬亮度。'],
      question: ['Which switch would you use to turn off both lamps together?', '你會用哪個開關，同時關掉兩盞燈？']
    }
  };
  const lesson = lessons[document.body.dataset.mission];
  if (!lesson) return;
  const t = (...pair) => OrionI18n.t(...pair);
  const dialog = document.createElement('dialog');
  dialog.id = 'discoveryDialog'; dialog.className = 'discovery-dialog';
  dialog.setAttribute('aria-labelledby', 'discoveryTitle');
  dialog.innerHTML = `<div class="discovery-toolbar"><span id="discoveryBadge"></span><button type="button" id="discoveryLanguage"></button><button type="button" id="discoveryClose"></button></div>
    <h2 id="discoveryTitle" tabindex="-1"></h2><p id="discoveryIntro"></p>
    <div class="discovery-animation"><div id="discoveryPicture" aria-hidden="true"></div><p id="discoveryCaption" aria-live="polite" aria-atomic="true"></p></div>
    <div class="discovery-controls"><button type="button" id="discoveryPrevious"></button><span id="discoveryStep"></span><button type="button" id="discoveryNext"></button><button type="button" id="discoveryPlay"></button></div>
    <h3 id="discoveryIdeaLabel"></h3><p id="discoveryIdea"></p><aside><strong id="discoveryQuestionLabel"></strong><p id="discoveryQuestion"></p></aside>
    <div class="discovery-actions"><button type="button" id="discoveryDone"></button><a href="../../" id="discoveryMap"></a></div>`;
  document.body.append(dialog);
  const $ = id => document.getElementById(id);
  const reopen = document.createElement('button');
  reopen.type = 'button'; reopen.className = 'discovery-reopen'; reopen.hidden = true;
  reopen.setAttribute('aria-haspopup', 'dialog'); reopen.setAttribute('aria-controls', dialog.id);
  (document.querySelector('.result-panel') || document.querySelector('main')).append(reopen);
  let complete = false, step = 0, timer = null;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  function stop() { clearTimeout(timer); timer = null; }
  function paint() {
    $('discoveryBadge').textContent = t('DISCOVERY UNLOCKED', '解開新知識');
    $('discoveryLanguage').textContent = t('繁體中文', 'English');
    $('discoveryLanguage').setAttribute('aria-label', t('Read in Traditional Chinese', '以英文閱讀'));
    $('discoveryClose').textContent = t('Close ×', '關閉 ×');
    $('discoveryTitle').textContent = t(...lesson.title);
    $('discoveryIntro').textContent = t('You solved the mystery. Here is the idea you explored!', '你解開了謎團！一起看看剛才探索的知識吧！');
    if ($('discoveryPicture').textContent !== lesson.steps[step][0]) {
      const frame = document.createElement('span'); frame.className = 'discovery-frame';
      frame.textContent = lesson.steps[step][0]; $('discoveryPicture').replaceChildren(frame);
    }
    $('discoveryCaption').textContent = t(...lesson.steps[step].slice(1));
    $('discoveryStep').textContent = t(`Step ${step + 1} of 3`, `第 ${step + 1} 步，共 3 步`);
    $('discoveryPrevious').textContent = t('← Back', '← 上一步');
    $('discoveryNext').textContent = t('Next →', '下一步 →');
    $('discoveryPrevious').disabled = step === 0; $('discoveryNext').disabled = step === 2;
    $('discoveryPlay').textContent = timer !== null ? t('Pause', '暫停') : t('▶ Play again', '▶ 再看一次');
    $('discoveryIdeaLabel').textContent = t('The big idea', '記住這個小秘密');
    $('discoveryIdea').textContent = t(...lesson.takeaway);
    $('discoveryQuestionLabel').textContent = t('Wonder about it…', '想一想……');
    $('discoveryQuestion').textContent = t(...lesson.question);
    $('discoveryDone').textContent = t('Got it · back to the game', '明白了 · 返回遊戲');
    $('discoveryMap').textContent = t('Choose another mission →', '選擇另一個任務 →');
    reopen.textContent = t('✧ See what you discovered', '✧ 重看我的發現');
  }
  function tick() {
    timer = setTimeout(() => { timer = null; if (!dialog.open) return; step++; if (step < 2) tick(); paint(); }, 7000);
  }
  function open() {
    if (!complete || dialog.open) return;
    stop(); step = 0; dialog.showModal();
    if (!reduced.matches) tick();
    paint(); $('discoveryTitle').focus();
  }
  function close() { stop(); dialog.close(); if (complete) reopen.focus(); }
  $('discoveryClose').onclick = $('discoveryDone').onclick = close;
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  dialog.addEventListener('close', () => { stop(); paint(); });
  $('discoveryPrevious').onclick = () => { stop(); step = Math.max(0, step - 1); paint(); };
  $('discoveryNext').onclick = () => { stop(); step = Math.min(2, step + 1); paint(); };
  $('discoveryPlay').onclick = () => { if (timer !== null) stop(); else { step = 0; tick(); } paint(); };
  $('discoveryLanguage').onclick = () => OrionI18n.set(OrionI18n.lang === 'en' ? 'zh-Hant' : 'en');
  reopen.onclick = open;
  window.addEventListener('orion-language', paint);
  reduced.addEventListener('change', () => { if (reduced.matches) { stop(); paint(); } });
  window.OrionDiscovery = {
    update(value) {
      const wasComplete = complete; complete = Boolean(value); reopen.hidden = !complete;
      if (!complete) { stop(); if (dialog.open) dialog.close(); }
      else if (!wasComplete) queueMicrotask(open);
    }
  };
  paint();
})();
