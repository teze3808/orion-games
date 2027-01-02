# Orion’s Lost City / Orion 的失落古城

Treasure and mystery games for learning mathematics, computing, chemistry, biology, engineering, and broader science, in one repository.

- [Mission hub](https://orion-lost-city.teze3808.com/)
- [Treasure Gate — hash collisions](https://orion-lost-city.teze3808.com/games/orion-hash/)

```text
dist/
  index.html              Mission hub
  missions.js             Mission registry
  shared/                 Language, sigil storage, artwork
  games/orion-hash/        Treasure Gate
```

English and Traditional Chinese are supported throughout. Progress and language are saved in the same browser. The hub can reset the collection with confirmation. The hash mission awards the Echo Sigil on any successful opening; resetting all sigils in the hub changes its target hash.

Clone normally; there are no submodules. Run `python3 -m http.server 8765 --directory dist`. Push `main` to auto-deploy the entire site through Cloudflare Pages after its build-time regression checks. Run `node tests/language-and-rewards.cjs` for behavior checks.

Read [PROJECT.md](PROJECT.md) for the story and architecture, and [AGENTS.md](AGENTS.md) for development rules. The initial collection is complete: 26 games are playable. [The next ten-mission roadmap](ROADMAP.md) adds new adventures across eight subject areas; Sunken Harbour, Nectar Courier, Mosaic Treasury, Crystal Spring, Whispering Archive, Moonkeeper’s Observatory and Sky Crane are released and three plans remain. Add each future game under `dist/games/` and reuse `dist/shared/`.

The former standalone orion-hash history is preserved in this repository’s merge history.

## Collection reset and puzzle target
The shared progress record also includes `hashTarget` (integer 0–9; legacy records default to 0). Reset all sigils clears rewards and chooses a target different from the previously saved target. The in-game Restart adventure button has been removed. A fresh game visit loads that target; open tabs and restored pages synchronize it, clear current attempts, and hide hints. Language and other browser data remain unchanged. Failed collection-reset saves leave both rewards and target unchanged.

## Passcode clearing
After submitting a code, clear the input after two seconds without resetting the puzzle, result, or reward. New typing/keypad input cancels the pending clear so it never erases a fresh attempt. There is no in-game Restart adventure button. Relock keeps the current puzzle; only the hub’s full collection reset requests a different saved target.

- [The Moonlit Letter — Caesar cipher](https://orion-lost-city.teze3808.com/games/orion-cipher/)

Run `node tests/cipher.cjs` for the three-stage cipher, language, rewards and reset checks. Daily mission history is in [RELEASES.md](RELEASES.md).

- [The Counterweight Vault — levers and balance](https://orion-lost-city.teze3808.com/games/orion-levers/)

Three missions are now playable. Run `node tests/levers.cjs` for prediction, lever physics, distinct solutions, bilingual state, and progress checks. See [SCIENCE.md](SCIENCE.md) for science sources and model limitations.

- [The Crystal Alchemist’s Workshop — separating mixtures](https://orion-lost-city.teze3808.com/games/orion-mixtures/)

Run `node tests/mixtures.cjs` for chemistry, wrong-order retries, bilingual state, rewards and storage checks. Five missions are playable.

- [The Starlight Tower — binary place value](https://orion-lost-city.teze3808.com/games/orion-binary/)

Run `node tests/binary.cjs` for all 16 lamp patterns, encoding/decoding challenges, invalid answers, bilingual state, rewards and reset checks.

Workshop UI (2026-09-25): illustrated materials, large tool cards, a live treasure checklist and a guided uncover → experiment → check flow. Drag a tool onto the jar, or tap/select a tool and then activate the jar. Realistic tool pictures, picture goals and material-transfer animations show the experiment.

Counterweight Vault: drag the glowing right-hand stack along the beam, tap a position, or use the position slider. The final seal adds +/− and a draggable weight-count slider. Both controls support keyboard input and English/繁體中文.

Moonlit Letter: drag the inner alphabet ring to rotate the cipher wheel. The outer alphabet stays fixed. Use ±1 buttons or keyboard arrows for precise alignment; the complete letter-pair table remains available on request.

## iPad play layout — 2026-09-25
All playable missions use the shared tablet workbench: session seal progress at the top, the experiment and touch controls on the left, and readings, observations, rewards and compact story artwork on the right. Keep these two columns at iPad portrait and landscape widths (700px and above); phones stack experiment then results. Chemistry collection trays appear in the result panel. Preserve at least 44px touch targets, keyboard alternatives and hidden hints. The hub shows the sigil collection above the mission introduction. Future missions should use `shared/play-layout.css` and `shared/play-layout.js` or follow the same arrangement. Check both languages at 768×1024 and 1024×768, as well as phone width. Progress shows seals completed in this play session; collection remains browser-persistent.

Tablet results stay visible during experiment scrolling, with their own scroll area for long observations. The hub’s full sigil collection and reset controls are under “View sigils & reset options”. Browser QA covered all five missions in English and Traditional Chinese at 768×1024 and 1024×768, plus the stacked 390px phone layout. Verified chemistry separation and progress, lever drag and balance, cipher live mapping, binary signal success, and gate opening. These are browser viewport checks, not a physical iPad Safari test.

## Sleeping Seed Vault / 沉睡種子寶庫
Play `games/orion-seeds/` to investigate water, light and fair comparisons with pictured bean seeds and seedlings. Earn the Verdant / 青翠 sigil by completing three predicted trials. Uses the shared tablet layout and English/Traditional Chinese helpers. Run `node tests/seeds.cjs`; scientific assumptions and references are in SCIENCE.md. Six missions are playable; seven remain planned.

## Direct balance and top scene — 2026-09-25
All six mission pictures now sit directly above the top progress bar, retaining their live scene status and seal displays; experiments remain on the left and results on the right for tablets. Future missions must follow this arrangement. The Counterweight Vault shows live tilt without predictions or a release button. Release a drag or finish a slider adjustment at balance to record it. Drag horizontally for position, vertically up/down for block count on the final seal; sliders and +/− remain accessible alternatives. Cancelled drags restore both settings and cannot earn a seal. The final challenge still requires two distinct balanced designs.

Counterweight Vault now uses a viewport-fitted tablet workbench at widths ≥700px and heights ≥600px. Picture, progress, beam, controls and current result fit together; optional hints, logs and notes expand in the result panel. Smaller screens retain natural scrolling for accessible controls.

## Random challenges on reset — 2026-09-25
Reset all sigils now atomically changes the hash target and a persistent variant for every other playable mission, excluding each immediately previous variant. Existing collections without variant fields use the original questions. Replay chooses a different variant for that mission without erasing sigils. Reloads retain saved questions; language changes and unrelated rewards do not reroll them. Open tabs synchronize on storage/pageshow. Failed collection resets change neither questions nor rewards. When replay storage is blocked, the new variant works for that session but cannot persist across reloads.

Variant banks: Moonlit Letter (10 message/shift sets), Starlight Tower (10 number sets), Counterweight Vault (5 solvable load sets, each with two or more final balanced designs), Crystal Workshop (3 material/collection-goal sets), Sleeping Seed Vault (2 contrasting comparison sets). Hints, pictured goals and success checks derive from the selected set in both languages. Science variants reuse the documented material properties and bean model; they change experimental conditions or collection goals, not scientific rules. Taking a fresh chemistry sample retries the current problem; relocking the hash gate retains the puzzle for collision exploration. Future games must provide non-repeating reset variants, solvability checks, and generated hints before publication.

## The Mist Keeper / 霧海守望者
[Play the numbered sea-cave mystery](https://orion-lost-city.teze3808.com/games/orion-mist/). Learn ordered search and discover binary search through higher/lower clues across three shores. Earn the Mist / 迷霧 sigil; eight new-question sets support replay and reset. Seven missions are playable; six remain planned. Tests: `node tests/mist.cjs`.


## The Lantern Circuit / 星燈迴路
[Play](https://orion-lost-city.teze3808.com/games/orion-circuits/) — physics through complete circuits, branch switches and a shared switch. Match three pictured lamp patterns for the Spark / 火花 sigil. Six randomized puzzle sets, bilingual hidden hints and a tablet workbench. Eight missions are now playable; six remain planned. `node tests/circuits.cjs` checks circuit truth tables independently, all variants, rewards and reset/storage behavior.

All eight games use the top artwork for visible progress; the duplicate progress row has been removed from the visual layout.
The Treasure Gate now shares the collection’s top artwork, compact story, teal/gold workbench and viewport-fitted tablet layout.


## Completion discoveries — 2026-09-27
All eight playable missions open a child-friendly bilingual discovery dialog on session completion. Shared `discovery.js` / `discovery.css` provide three illustrated animated steps, a short explanation and an optional thinking question. Examples are labelled; they do not claim to be the current randomized question. The dialog does not award or save rewards. It appears once per completed session, can be closed with Escape or the visible controls, and can be reopened from results. Replay or collection reset hides it until completion again. The hash game shows it on the first opening and keeps it available during collision exploration.

Use native modal focus containment, an in-dialog language switch, 44px controls, manual back/next, pause/replay, and a scrollable small-screen layout. Automatic steps run once, seven seconds apart; reduced-motion users get manual steps by default. No third-party video, accounts or network requests are needed. Future games must provide a similarly understandable post-completion explanation, keeping it hidden before success. Science explanations retain the model limits documented in SCIENCE.md.

### New mission: The Bridge of Truth / 石像的真假橋
Play `games/orion-logic/`: test gems, compare bridge outcomes and discover AND, OR and NOT to collect the Truth Sigil. Includes original cinematic owl-bridge artwork, full English/Traditional Chinese, tablet layout, saved randomized guardian order and a child-friendly animated completion explanation. Nine missions are playable. Run `node tests/logic.cjs` for the logic/persistence checks; `node tests/discovery.cjs` covers all nine completion lessons.

### The Cloudkeeper’s Vault / 雲守者的水之密庫
`games/orion-water/` explores ice, liquid water and invisible water vapour through virtual warming/cooling. Earn the Transformation / 幻化 Sigil across three target forms. Includes six saved randomized journeys, bilingual play, realistic mountain-observatory art and an animated completion lesson. Ten missions are now playable. Test with `node tests/water.cjs`.

## September 30: The Crystal Express
[Play the sorting mission](https://orion-lost-city.teze3808.com/games/orion-sort/): tap two carriages to swap numbers into ascending or descending order. Three trains earn the Order / 秩序 Sigil. Bilingual, keyboard/touch friendly, six saved question sets and a completion explanation. Eleven missions are playable; four remain planned. Run `node tests/sort.cjs` for its behavioral checks.

## October 1: The Prism Lantern Vault
[Play the light-mixing mission](https://orion-lost-city.teze3808.com/games/orion-light/): switch red, green and blue lanterns to match three glowing seals and earn the Radiance / 光華 Sigil. Six saved question sets, bilingual touch/keyboard controls and a completion explanation. Twelve missions playable, four planned. Test with `node tests/light.cjs`.

### The Gem Balance / 寶石天平室
Play `games/orion-balance/`: test a mystery gem’s value with a live balance, then solve extra-block and equal-pair puzzles to collect the Balance / 平衡 sigil. Six reset variants, English/Traditional Chinese, touch/keyboard controls and a completion explanation. The hub now has thirteen playable missions and three planned stories.

### The Sunstone Courtyard / 日影石庭
Play `games/orion-shadows/`: move virtual sunlight around a pillar and raise/lower it to discover shadow direction and length. Match three outlines to earn the Sunshadow / 日影 sigil. Eight replay/reset sets, English/Traditional Chinese, original cinematic artwork, tablet controls and a completion explanation. The hub now offers fourteen playable missions and three planned stories.

## Cloudflare Pages hosting
[Orion’s Lost City / Orion 的失落古城](https://orion-lost-city.teze3808.com/) runs on Cloudflare Pages project `orion-lost-city`. Each push to `teze3808/orion-games` on `main` runs all `tests/*.cjs` before publishing `dist`. Verify the production commit and live hub and game on the custom domain. GitHub provides source and CI only. The new origin starts with a fresh collection by request. Keep the existing storage keys. Browser data from Render stays on that origin.

## Mission-map background — 2026-10-03
The hub opens with the collection and mission cards, without the introductory hero panel or separate Treasure Gate call-to-action. Reuse the approved lost-city gate artwork as a full-viewport decorative background, with dark readable panels and responsive framing. Keep every available mission independently clickable and retain bilingual controls.

## Visible sigil overview — 2026-10-03
The mission title/count and sigil collection share one compact panel. Show all sigils directly as small labelled icons, with gold and a check mark for collected sigils and accessible bilingual collection states. No disclosure hides the collection. Reset all sigils sits beside the language selector in the top header; preserve its confirmation and shared reset behavior.

## Icon-only sigils — 2026-10-03
Sigils are 44px icon buttons without permanent name labels. Hover, keyboard focus or tapping reveals the bilingual name, collection state, mission title and story in a tooltip. Hover/focus adds a soft glow and lift; reduced motion disables movement. Escape dismisses descriptions. Preserve gold/check-mark earned indicators and the header reset control.

## Clockwork Fox — 2026-10-04
Play [The Clockwork Fox](https://orion-lost-city.teze3808.com/games/orion-fox/): plan a route, add arrow commands and repeats, and watch a brass fox find three treasures. Learn sequencing, counted repetition and debugging; earn the Footprint / 足跡 sigil. Eight replay/reset sets, bilingual explanations, original cinematic garden art and tablet-friendly controls. Fifteen missions are now playable; two remain planned.

## Gearkeeper’s Vault — 2026-10-05
[Play the Gearkeeper’s Vault](https://orion-lost-city.teze3808.com/games/orion-gears/). Swap output wheels and add a middle gear to learn how gears change direction and speed. Restore three seals to collect the Motion / 傳動 sigil. Includes six replay/reset sets, bilingual hints and completion explanation, original cinematic workshop art and tablet-friendly controls. Sixteen missions are playable; two remain planned.

- [The Broken Star Signal — parity and error detection](https://orion-lost-city.teze3808.com/games/orion-signal/)

Seventeen missions are playable. The signal mission tests one-bit and two-bit changes, earns the Star Speech Sigil, and includes eight reset/replay sets and bilingual completion discoveries. Run `node tests/signal.cjs` for all 256 flip masks and reward/persistence checks.

- [The Living Tapestry — food chains and energy flow](https://orion-lost-city.teze3808.com/games/orion-foodchains/)

Eighteen missions are playable. Restore three habitat chains to earn the Connection Sigil. Six replay/reset journeys retain existing collection data. Run `node tests/foodchains.cjs` for 2,160 ordered selections and persistence/translation checks.

2026-10-08: [The Heart of the Labyrinth](https://orion-lost-city.teze3808.com/games/orion-maze/) teaches weighted shortest paths through three tap-to-trace treasure maps. Earn the Wisdom Sigil by finding a least-energy route on each map. English/Traditional Chinese, six reset/replay sets, undo, hidden clues and a completion explanation. The collection now has 19 playable missions; the initial roadmap is complete.

2026-10-09: [The Sunken Harbour](https://orion-lost-city.teze3808.com/games/orion-buoyancy/) teaches average density and floating with three sealed-capsule experiments. Earn the Afloat / 浮航 Sigil. Six reset/replay sets, English/Traditional Chinese, hidden hints and an animated completion lesson.

2026-10-10: [The Nectar Courier](https://orion-lost-city.teze3808.com/games/orion-pollination/) teaches pollen transfer from anther to stigma and compatibility in a simplified apple orchard. Three flower seals earn Blossom / 花信; six replay/reset journeys, bilingual hints and a completion lesson.

2026-10-11: [The Mosaic Treasury](https://orion-lost-city.teze3808.com/games/orion-fractions/) explores equivalent fractions through equal-area tile puzzles. Earn Unity / 合一 after three seals, including two distinct final representations. Six bilingual reset/replay journeys, hidden hints and a completion lesson.

- [The Moonkeeper’s Observatory — Moon phases](https://orion-lost-city.teze3808.com/games/orion-moonphases/)

Drag the Moon or use keyboard controls to match three Earth-view phases. Eight saved journeys; run `node tests/moonphases.cjs`.

- [The Sky Crane — pulleys and force–distance trade-off](https://orion-lost-city.teze3808.com/games/orion-pulleys/)

Choose a pulley arrangement and drag the rope or use the keyboard slider. Six saved journeys; run `node tests/pulleys.cjs`.

2026-10-16: [The Fossil Staircase](https://orion-lost-city.teze3808.com/games/orion-strata/) teaches relative order in undisturbed rock layers. Drag or use arrows to arrange cards and place a story-event marker. Three columns earn Deep Time / 遠古. Six bilingual saved journeys; `node tests/strata.cjs`.

2026-10-17: [The Chance Compass](https://orion-lost-city.teze3808.com/games/orion-probability/) teaches theoretical probability and random outcomes. Build three bags and investigate draws with replacement to earn Possibility / 可能. Six saved bilingual journeys; `node tests/probability.cjs`.

2026-10-18: [The Winter Lantern](https://orion-lost-city.teze3808.com/games/orion-insulation/) teaches insulation and fair comparisons. Compare jackets and thickness, then meet a warmth target to earn Warmth / 暖光. Six saved bilingual journeys; `node tests/insulation.cjs`. All ten second-expedition missions are now playable; daily expansion continues.

2026-10-19: [The Mirror Garden](https://orion-lost-city.teze3808.com/games/orion-reflection/) teaches reflection across vertical, horizontal and diagonal lines. Place matching gems in three gardens to earn Twinlight / 雙光. Six saved bilingual sets; `node tests/reflection.cjs`.

2026-10-20: [The Star Post](https://orion-lost-city.teze3808.com/games/orion-packets/) teaches reliable message reconstruction. Three deliveries earn Delivery / 傳訊. Six bilingual saved sets; `node tests/packets.cjs`.


- [The Atom Treasury / 原子寶庫](https://orion-lost-city.teze3808.com/games/orion-atoms/) — conservation of atoms through molecule tiles.


### The Moonwing Archive / 月翼檔案館
[Play the identification-key mission](https://orion-lost-city.teze3808.com/games/orion-keys/). Observe three fictional beetles, follow branching feature choices, and earn the Insight / 明察 Sigil. Includes English/Traditional Chinese, touch/keyboard controls, six reset/replay journeys and an animated completion explanation.


### The Garden of Measures / 量度花園
[Play the area and perimeter mission](https://orion-lost-city.teze3808.com/games/orion-measures/). Shape three gardens, compare soil area and fencing, and earn the Measure / 量度 Sigil. Both languages, six journeys and animated completion discovery.


### The Magnet Ferry / 磁石渡船
[Play the magnetic-poles mission](https://orion-lost-city.teze3808.com/games/orion-magnets/). Test attraction and repulsion, identify a hidden pole from two observations, and earn the Compass / 磁向 Sigil. Six journeys, both languages and a completion lesson.


### Star Map Vault / 星圖寶庫 — 2026-10-26
36 playable missions. Learn ordered coordinates and displacement by moving a blue marker through three maps. Earn the Wayfinder / 尋路 Sigil. Six reset/replay sets, English/Traditional Chinese, hidden clues and completion discovery. [Play](https://orion-lost-city.teze3808.com/games/orion-coordinates/).


### Cloud Cargo Vault / 雲端貨倉 — 2026-10-27
37 playable missions. Learn stacks and last-in-first-out by loading and unloading treasure crates in three batches. Earn Skyhold / 雲藏. Six saved replay/reset journeys, English/Traditional Chinese and completion discovery. [Play](https://orion-lost-city.teze3808.com/games/orion-stack/).


### The Colour Spring / 彩泉秘境 — 2026-10-28
38 playable missions. Explore concentration, dilution and equal-ratio mixtures with two illustrated vessels. Earn Tint / 彩泉. Six saved journeys, English/Traditional Chinese and completion discovery. [Play](https://orion-lost-city.teze3808.com/games/orion-dilution/).


### The Echo Cavern / 回音洞窟 — 2026-10-29
39 playable missions. Match recorded echoes by estimating cave-wall distances, discover the sound’s round trip, and earn Resonance / 鳴響. Six saved journeys, English/Traditional Chinese and an illustrated completion lesson. [Play](https://orion-lost-city.teze3808.com/games/orion-echo/).

- [The Butterfly Conservatory — butterfly life cycle](https://orion-lost-city.teze3808.com/games/orion-butterfly/) (2026-10-30). The collection now has 40 playable missions.

- [The Ramp Treasury — inclined planes](https://orion-lost-city.teze3808.com/games/orion-ramp/) (2026-10-31). The collection now has 41 playable missions.

- [The Gem Caravans — greatest common factor](https://orion-lost-city.teze3808.com/games/orion-caravan/) (2026-11-01). The collection now has 42 playable missions.

- 2026-11-02: [The Twin Lantern Vault / 雙燈寶庫](https://orion-lost-city.teze3808.com/games/orion-xor/) — computing: XOR, four touch switches, six saved journeys and the Switchlight Sigil. 43 playable missions.

- 2026-11-03: [The Inkkeeper’s Archive / 墨守者檔案館](https://orion-lost-city.teze3808.com/games/orion-ink/) — chemistry: paper chromatography, dye comparison, six saved journeys and the Spectrum Sigil. 44 playable missions.

- [The Dawn Observatory / 黎明天文臺](https://orion-lost-city.teze3808.com/games/orion-dawn/) — Earth rotation and day/night.
- [The Walled Garden / 圍牆花園](https://orion-lost-city.teze3808.com/games/orion-garden/) — reshape a fixed fence to plant a target area.

- [The Lantern Ferry / 燈火渡輪](https://orion-lost-city.teze3808.com/games/orion-queue/) — first-in, first-out queues.

- [The Springkeeper’s Gate / 彈簧守護者之門](https://orion-lost-city.teze3808.com/games/orion-springs/) — pulling force, spring extension and stiffness.

- [The Prime Gem Archive / 質數寶石檔案館](https://orion-lost-city.teze3808.com/games/orion-primes/) — discover primes and factors by arranging gemstones.

- [The Pea Keeper’s Conservatory / 豌豆守護者的溫室](https://orion-lost-city.teze3808.com/games/orion-inheritance/) — combine parent alleles and discover inheritance possibilities.

- [The Indicator Lantern Lab / 指示燈籠實驗室](https://orion-lost-city.teze3808.com/games/orion-ph/) — test fictional samples and compare pH readings. 51 playable missions.

- [The Harbour Bell Tower / 海港雙鐘樓](https://orion-lost-city.teze3808.com/games/orion-bells/) — explore common multiples with two clockwork bells.

- [The Pixelwright’s Workshop / 像素工坊](https://orion-lost-city.teze3808.com/games/orion-pixels/) — decode, repair and encode a tiny two-colour image.

- [The Mountain Map Room / 山徑藏圖室](https://orion-lost-city.teze3808.com/games/orion-mapscale/) — measure three mountain routes using a map scale.

- [The Tidekeeper’s Archive / 潮汐守護者的檔案館](https://orion-lost-city.teze3808.com/games/orion-median/) — put water levels in order and find the median.

- [The Sandstone Vault / 砂岩密庫](https://orion-lost-city.teze3808.com/games/orion-pressure/) — spread a fixed force over different contact areas.

- [The Helix Library / 螺旋藏書館](https://orion-lost-city.teze3808.com/games/orion-dna/) — rebuild complementary DNA partners.


- [The Molecule Cabinet / 分子秘櫃](https://orion-lost-city.teze3808.com/games/orion-substances/) — classify three particle samples to earn Essence / 本質.


- [The Turning Mosaic Hall / 轉紋大廳](https://orion-lost-city.teze3808.com/games/orion-rotation/) — explore quarter- and half-turns; earn Turnstone / 轉石.


- [The Lantern Clock Chamber / 擺燈鐘室](https://orion-lost-city.teze3808.com/games/orion-pendulum/) — explore pendulum length and full-swing time; earn Timekeeper / 守時.


- [The Carry Lantern Vault / 進位燈寶庫](https://orion-lost-city.teze3808.com/games/orion-carry/) — explore binary addition and carrying; earn Carrylight / 進光.


Playable: [The Rainpath Valley / 雨徑山谷](https://orion-lost-city.teze3808.com/games/orion-runoff/) — downhill runoff, six saved map journeys, three reservoirs and the Flowtrail sigil.


Playable: [The Atomkeeper’s Forge / 原子守護者的工坊](https://orion-lost-city.teze3808.com/games/orion-reactions/) — balance three reaction tablets and collect Conservation / 守恆.


Playable: [The Star-Sail Loft / 星帆閣](https://orion-lost-city.teze3808.com/games/orion-angles/) — restore three missing triangle angles and earn Starcorner / 星角.


Playable: [The Mistglass Conservatory / 霧晶溫室](https://orion-lost-city.teze3808.com/games/orion-diffusion/) — observe diffusion, distinguish net flow from equal exchange and earn Exchange / 交流.


Playable: [The Clockwork Assembly Dock / 機巧裝配碼頭](https://orion-lost-city.teze3808.com/games/orion-dependencies/) — arrange prerequisite-respecting plans and earn Sequencecraft / 序巧.


2026-11-26: [The Starwind Courier / 星風信使](https://orion-lost-city.teze3808.com/games/orion-speed/) — average speed, unequal journey segments and waiting time; six saved journeys and the Starwind / 星風 sigil.


2026-11-27: [The Pearlkeeper’s Treasury / 珍珠守護者的寶庫](https://orion-lost-city.teze3808.com/games/orion-mean/) — redistribute pearls to discover arithmetic mean; six saved journeys and the Pearlheart / 珠心 sigil.

2026-11-28: [The Isotope Lantern Archive / 同位素燈檔案館](https://orion-lost-city.teze3808.com/games/orion-isotopes/) — compare proton and neutron counts to identify isotopes; six saved journeys and the Kinship / 同源 sigil.

2026-11-29: [The Hydraulic Gatehouse / 液壓閘樓](https://orion-lost-city.teze3808.com/games/orion-hydraulics/) — hydraulic pressure, piston area and force–distance trade-off; six saved journeys and the Waterlift / 水舉 sigil.

- [The Twin Garden Ledger / 雙園名冊](https://orion-lost-city.teze3808.com/games/orion-sets/) — compare plant lists to discover intersection, union and difference; earn the Commonleaf / 共葉 sigil.

- [The Starlight Archive / 星光檔案館](https://orion-lost-city.teze3808.com/games/orion-spectra/) — match absorption and emission line positions to earn the Lightprint / 光紋 sigil.

- [The Membrane Fountain / 薄膜泉庭](https://orion-lost-city.teze3808.com/games/orion-osmosis/) — predict water movement across a membrane and earn the Waterpass / 透水 sigil.

- [The Mosaic Courtyard / 拼磚庭院](https://orion-lost-city.teze3808.com/games/orion-area/) — discover area and perimeter by resizing tiled courtyards; earn the Tilebound / 磚界 sigil.

- [The Amber Cargo Vault / 琥珀貨艙](https://orion-lost-city.teze3808.com/games/orion-density/) — compare mass and volume to match densities and earn the Ambermass / 琥衡 sigil.

- [The Ion Lantern Chamber / 離子燈室](https://orion-lost-city.teze3808.com/games/orion-ions/) — adjust electron counts to discover neutral atoms and ion charges; earn the Chargeglow / 電輝 sigil.

## Twelve-Gate Observatory — 2026-12-06
Mission/variant `modulo` (six saved journeys), sigil `returnstar` / Returnstar / 回星. Choose the final gate on a clockwise 0–11 ring. Three routes progress from no wrap to crossing zero, then two or more full circuits. Optional one-step walking provides evidence without automatically submitting an answer. All three correct destinations required. The ring represents cyclic addition, not astronomy or a real clock mechanism. Preserve bilingual hidden clues/discovery, saved non-repeating replay/reset and honest save recovery.

Validation: all regression suites passed, including 216 destination choices checked against an independent step-by-step walking oracle, route progression, walking bounds, invalid inputs, hints, reward gates, replay and failed-save recovery. Isolated Chrome verified keyboard controls, walking, wrong/retry, both languages, completion discovery, saved hub sigil, replay/reload and full collection reset with changed questions. Actual artwork and layouts inspected at 390×844, 768×1024 and 1024×768; landscape overflow corrected. These are viewport checks, not physical iPad Safari tests.

## Sunstone Engine Hall — 2026-12-07
Mission/variant `efficiency` (six saved journeys), sigil `sunwork` / Sunwork / 日功. Compare useful work divided by input energy. Three trials progress from equal input, to equal useful output, to a larger-output distractor with lower efficiency. All three highest-efficiency choices are required. Selecting a record exposes its useful/other energy partition. These are complete-cycle records with no net stored-energy change; other transfers do not destroy energy. Preserve bilingual hidden clues/discovery, saved replay/reset and honest save recovery.

Validation: all regression suites passed. New tests cover all 54 choices with an independent quotient oracle, unique maxima, positive conserved energy partitions, all three comparison structures, six journeys, invalid choices, hints, reward gates, replay and save failure recovery. Isolated Chrome verified keyboard selection, wrong/missing/retry, both languages, three-trial success, discovery, saved hub reward, replay/reload and full collection reset. Original artwork and layouts inspected at 390×844, 768×1024 and 1024×768 without overflow or console errors. Viewport checks are not physical iPad Safari tests.

## Starlight Booking Desk — 2026-12-08
Mission/variant `scheduling` (six saved journeys), sigil `starappointment` / Star Appointment / 星約. Slide a fixed-duration observation into a 0–12 window without overlapping existing bookings. Accept every valid start, including touching endpoints. Three nights increase the number of existing bookings; all three must pass. Timeline cells represent time intervals, not instants. One resource, whole time units, no setup time; this is insertion feasibility, not maximum-cardinality scheduling or astronomy. Preserve bilingual hidden clues/discovery, saved replay/reset and honest save recovery.

Validation: all regression suites passed. New tests check 216 start times against an independent occupied-slot oracle, alternative solutions, touching endpoints, out-of-window attempts, six journeys, invalid values, hints, reward gates, replay and failed-save recovery. Isolated Chrome verified keyboard controls, overlaps and late finishes, retry, language-preserved input, hidden clues, three-night completion, bilingual discovery, saved hub reward, replay/reload and full collection reset. Original artwork and layouts inspected at 390×844, 768×1024 and 1024×768 without horizontal overflow or console errors. Viewport checks are not physical iPad Safari tests.

## Moonfern Survey — 2026-12-09
Mission/variant `quadrats` (six saved journeys), sigil `fieldwisdom` / Fieldwisdom / 田察. Use four non-overlapping 1 m² sample counts to estimate a garden population. Three gardens progress from equal counts to varied counts, then an empty quadrat. Multiply sample mean density by whole garden area. All three calculated estimates required; the result is never claimed to be a census. Counts and placements are invented; representativeness is an assumption. Preserve bilingual hidden clues/discovery, saved replay/reset and honest save recovery.

Validation: all regression suites passed, including 1,098 proposed estimates checked against an independent counted-token/area oracle, empty quadrats, six journeys, bounds, hidden hints, all-stage reward, replay and failed-save recovery. Isolated Chrome verified keyboard controls, wrong/retry, both languages, three-garden completion, discovery, saved hub reward, replay/reload and full collection reset. Actual artwork and layouts inspected at 390×844, 768×1024 and 1024×768; tablet spacing corrected. These are viewport tests, not physical iPad Safari tests.


## Cloudglass Chamber — 2026-12-10
Mission/variant `boyle` (six saved journeys), sigil `breathspace` / Breathspace / 氣域. Adjust gas volume from 1–12 L to match each of three absolute pressures. Trials require compression, expansion, then a smaller compression. All three locks must match. Live readings follow constant pV; correctness uses exact products rather than rounded readings. Six journeys change reference and target pressures. A sealed ideal gas is held at constant temperature by heat exchange; slider positions represent equilibrium states. No friction, piston dynamics, heat-transfer times or real-gas effects. Symbolic dots do not represent stationary molecules. Preserve shared bilingual helpers, hidden clues/discovery, saved non-repeating replay/reset and honest reward-save recovery.

Validation: all regression suites passed. New coverage checks all 216 gas states against an independent pressure-ratio oracle, constant pV, decreasing pressure with increasing volume, unique solutions, six journeys, invalid inputs, hints, all-stage reward gates, replay and failed-save recovery. Isolated Chrome verified keyboard input, wrong/retry, language-preserved volume, all three locks, bilingual completion discovery, saved hub reward, replay/reload and full collection reset. Original artwork and layouts inspected at 390×844, 768×1024 and 1024×768 without horizontal overflow or console errors. These are viewport checks, not physical iPad Safari tests.


## Frostwatch Ledger — 2026-12-11
Mission/variant `range` (six saved journeys), sigil `frostspan` / Frostspan / 霜距. Restore the range of five temperature readings in each of three records: positive values, values across zero, then one unusually high reading. A reversible numeric sort helps observation without changing the record. Slider accepts 0–30 °C; require all three exact highest-minus-lowest answers. Range is a measure of spread, not an average. Invented exact readings do not establish true daily extremes or climate trends. Preserve bilingual hints/discovery, input across language changes, non-repeating saved replay/reset and honest save recovery.

Validation: all regression suites passed. New tests check 558 proposed ranges against an independent maximum-pairwise-distance oracle, negative readings, outlier influence, translation/order/repetition invariance, six journeys, invalid inputs, sorting, hints, all-stage rewards, replay and failed-save recovery. Isolated Chrome verified keyboard input, reversible sorting, wrong/retry, both languages, all three records, bilingual discovery, saved hub sigil, replay/reload and full collection reset. Actual artwork and layouts inspected at 390×844, 768×1024 and 1024×768 without horizontal overflow or console errors. These viewport tests are not physical iPad Safari tests.


## Starthread Relay — 2026-12-12
Mission/variant `hamming` (six saved journeys), sigil `starthread` / Starthread / 星線. Mark exactly the differing positions in three equal-length bit-message pairs of length 4, 6 and 8. First has one difference, second three; final pair is identical or opposite at every position. Empty selection is a valid answer only for identical messages. Display the verified Hamming distance after success. All three comparisons required. Both messages are visible; this is neither encryption nor an error-correcting code. Preserve bilingual hidden hints/discovery, selection across language changes, shared saved replay/reset and honest reward-save recovery.

Validation: all regression suites passed. New tests cover 2,016 selections against independent bit-flip reconstruction, zero/all differences, unique solutions, six journeys, invalid/duplicate selections, toggle/clear, hints, all-stage rewards, replay and save recovery. Isolated Chrome checked keyboard selection, wrong/retry, both languages, three-message completion, discovery, saved hub sigil, replay/reload and full collection reset. Artwork and layouts inspected at 390×844, 768×1024 and 1024×768 without horizontal overflow or console errors. Viewport checks are not physical iPad Safari tests.


## Rainkeeper’s Cistern — 2026-12-13
Mission/variant `budget` (six saved journeys), sigil `waterledger` / Waterledger / 水帳. Adjust a planned release from 0–30 L to leave exactly the target stored water. Three independent records progress from no evaporation to evaporation, then larger inflow. Live preview follows starting storage + inflow − evaporation − release; require all three exact balances. Tank capacity is 60 L and all offered plans remain physically nonnegative and within capacity. Evaporation transfers water to air rather than destroying it. Exact invented records omit leaks, seepage, overflow, density changes and weather uncertainty. Preserve shared bilingual helpers, hidden hints/discovery, saved replay/reset and honest save recovery.

Validation: all regression suites passed. New tests cover 558 release plans using an independent litre-token removal oracle, conservation, capacity bounds, six journeys, invalid inputs, hidden hints, all-stage rewards, replay and failed-save recovery. Isolated Chrome verified keyboard input, wrong/retry, language-preserved plans, all three records, bilingual discovery, saved hub sigil, replay/reload and full collection reset. Original artwork and layouts inspected at 390×844, 768×1024 and 1024×768 without horizontal overflow or console errors. Viewport checks are not physical iPad Safari tests.


## Copperlight Workshop — 2026-12-14
Mission/variant `ohm` (six saved journeys), sigil `copperflow` / Copperflow / 銅流. Adjust an ideal resistor from 1–18 Ω to match the specified current. Three locks compare an initial voltage, doubled voltage at the same target current, then doubled target current at unchanged voltage. Current is voltage divided by resistance. Display rounds to 0.01 A; success compares exact products. All three locks required. Model holds temperature constant with an ideal DC source and zero-resistance wires/meter; heating, power ratings and transient effects are omitted. Decorative artwork is not a wiring plan. Preserve bilingual hidden clues/discovery, saved replay/reset, unknown sigils and honest save recovery.

Validation: all regression suites passed. New tests cover 324 resistor settings with an independent repeated-addition voltage oracle, inverse current/resistance behavior, six journeys, doubling comparisons, invalid inputs, hidden hints, reward gates, replay, open-tab reset synchronization and blocked-first-award recovery. Isolated Chrome verified keyboard control, wrong/retry, both languages, all three locks, bilingual discovery, saved hub sigil, replay/reload and full collection reset. Actual artwork and layouts inspected at 390×844, 768×1024 and 1024×768 without horizontal overflow or console errors. These are viewport checks, not physical iPad Safari tests.


## Shellsong Archive — 2026-12-15
Mission/variant `mode` (six saved journeys), sigil `shellvoice` / Shellvoice / 貝語. Select every shell category with the highest frequency in each of three records. Stages have one, two and three modes respectively, with at least one less frequent category throughout. Letter codes identify four invented shell-shape categories; their order and colour have no numeric meaning. Optional grouping reorders records without changing counts or choices. All three exact sets required. Preserve bilingual hidden clues/discovery, saved non-repeating replay/reset and honest save recovery.

Validation: all regression suites passed. New tests cover all 288 selections using independent category bins, single and tied modes, order invariance, six journeys, invalid and duplicate choices, grouping, hidden hints, reward gates, replay/reset synchronization and blocked-first-award recovery. Isolated Chrome verified keyboard choice, wrong/retry, language-preserved choices, grouping, all three records, bilingual discovery, saved hub sigil, replay/reload and full collection reset. Original artwork and layouts inspected at 390×844, 768×1024 and 1024×768 without horizontal overflow or console errors. Viewport checks are not physical iPad Safari tests.


## Lanternwing Survey — 2026-12-16
Mission/variant `recapture` (six saved journeys), sigil `returnlight` / Returnlight / 歸光. Read two samples from each of three independent fictional gardens and restore the simple Lincoln–Petersen estimate, M × C / R. M is initially marked and released; C is everyone in the second sample; R is its marked subset. All three calculated estimates required, without claiming a true census. Six journeys vary M, while stages change the observed proportions. Marks and insects are virtual; the art is not data. Preserve bilingual hidden clues/discovery, saved non-repeating replay/reset and honest reward-save recovery.

Validation: all regression suites passed. New coverage checks 2,178 proposed estimates against an independent proportion oracle, record feasibility, unique solutions, six journeys, invalid values, hidden hints, language-preserved input, all-stage rewards, reset synchronization and blocked-first-save recovery. Isolated Chrome verified keyboard input, wrong/retry, both languages, full completion, discovery, saved hub reward, replay/reload and full collection reset. Actual artwork and layouts inspected at 390×844, 768×1024 and 1024×768 without horizontal overflow or console errors. These viewport checks are not physical iPad Safari tests.


## The Starfall Clock / 星影鐘 — 2026-12-17
In games/orion-transit/ players tune the days per orbit and predict the next dip for three stars. The last record has one missing observation. Both settings must match for all three rings to earn Starbeat / 星律 (starbeat). Six saved transit variants change the periods. The live tick list starts at the first dip.

All regression suites passed, including 6,480 dial pairs compared against generated tick sequences. Chrome checks covered bilingual play, hidden hints, retries, keyboard controls, discovery, saved rewards, replay, reload and collection reset at phone and tablet viewport sizes.

2026-12-18 — [The Glasswing Bazaar / 琉璃蝶市集](dist/games/orion-colouring/) teaches graph colouring through three lantern puzzles.

2026-12-19 — [The Tremor Vault / 震波寶庫](dist/games/orion-seismic/) teaches earthquake distance through P and S arrival times.

2026-12-20 — [The Jade Skyship / 翡翠飛船](dist/games/orion-volume/) explores volume by packing layers of unit cubes.

2026-12-21 — [The Saltglass Shrine / 鹽晶神殿](dist/games/orion-salts/) explores charge balance and simplest ionic ratios with virtual tiles.

2026-12-22 — [The Firefly Causeways / 螢光群橋](dist/games/orion-bridges/) explores engineering redundancy by testing alternate routes across islands.

2026-12-23 — [The Coral Census / 珊瑚礁大調查](dist/games/orion-reefs/) compares observed species richness and evenness in reef fish surveys.

2026-12-24 — [The Snowbell Tower / 雪鈴鐘樓](dist/games/orion-pitch/) explores pitch and octaves through visual wave matching and optional tones.

2026-12-25 — [The Starlight Sleigh / 星光雪橇](dist/games/orion-sleigh/) explores the 0/1 knapsack problem through Christmas deliveries.

2026-12-26 — [The Light-Year Letters / 光年密函](dist/games/orion-lightyears/) explores light travel time and the distance unit light-year.

## 2026-12-27 — The Lotus Fleet / 蓮燈船隊

Play [The Lotus Fleet](dist/games/orion-percent/) to find a percentage of a set of lotus lamps.

## 2026-12-28 — The Frost Rail / 冰霜鐵道

Play [The Frost Rail](dist/games/orion-momentum/) to balance opposing momenta.

## 2026-12-29 — The Hundred Doors / 百門寶殿

Mission 100, [The Hundred Doors](dist/games/orion-doors/), explores factor pairs and perfect squares.

## 2026-12-30 — The Dew Garden / 晨露花園

[The Dew Garden](dist/games/orion-dew/) explores dew point by testing virtual leaves.

## 2026-12-31 — The Midnight Relay / 午夜接力

[The Midnight Relay](dist/games/orion-midnight/) explores UTC offsets and calendar rollover.

## 2027-01-01 — The Sunrise Airship / 晨曦飛船

[The Sunrise Airship](dist/games/orion-airship/) explores finite state machines with a two-button compass.

## 2027-01-02 — The Cloud Palace Laboratory / 雲宮實驗室

[The Cloud Palace Laboratory](dist/games/orion-phases/) explores melting and boiling points through virtual tests.

### Play immediately

[Today's adventure](https://orion-lost-city.teze3808.com/) features the newest playable mission. Try Surprise me, search in either language, or open My sigils to view or reset your collection. Finish any mission to play the optional light passage. Rotate the tiles and light a route between the stars. Shuffle for another board.

Try the temperature dial in Cloud Palace, steer the Sunrise Airship or balance a diagram in the Atomkeeper’s Forge and regroup its atoms.

### [Topic guide](https://orion-lost-city.teze3808.com/topics.html)

Search by subject or title and open any game directly. The [bilingual CSV](https://orion-lost-city.teze3808.com/orion-topics.csv) includes each title, teaching topic, activity and playable link.

Select **✦ Side quest / 支線挑戰** on a mission picture to practise its idea in a short, separate puzzle. Use the opposite corner to see the original artwork in full. Close either view to continue the main mission. The main mission awards the sigil.
