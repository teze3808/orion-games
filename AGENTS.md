# Agent instructions — Orion’s Expedition

## Required visual quality for future games
For every future game, match or exceed the approved Moonlit Letter artwork update (moon-door.jpg and ARTWORK.md). Use the built-in ImageGen tool, following its skill, for original mission-specific realistic cinematic artwork and an atmospheric treasure/mystery environment. Integrate the artwork into the main scene and a coherent background, with detailed believable materials, moonlight or other story-appropriate lighting, depth and a welcoming child-friendly mood. Do not ship placeholder geometric scenery as the finished visual. Keep controls and text readable, hints hidden, and both English and Traditional Chinese polished. Verify the actual artwork loads, desktop and mobile crops preserve the focal subject, and success feedback fits the scene. Save generated assets inside the repository, optimize delivery, and record prompts in ARTWORK.md. Use the Moonlit Letter as the quality reference, while giving each mission its own setting and identity.

Read `PROJECT.md` before changing this project. These instructions apply to this game repository, not the parent HKBUAS school organizer.

## Preserve the experience
- Keep the world centered on treasure, mystery, and puzzle discovery.
- Every available mission is independently accessible. Never introduce sequential unlocks or sigil paywalls.
- Keep solutions, original codes, and teaching explanations hidden on initial gameplay screens. Provide progressive optional hints through a discreet but accessible rune button.
- Use Traditional Chinese, not Simplified Chinese, for new Chinese text. Retain official English concept names where helpful.
- Do not claim a planned game is playable. Coming-soon cards must not link to broken routes or empty games.
- Preserve the orion-hash subproject and all unrelated user changes.

## Subject scope and mission planning
- Build for mathematics, computing, chemistry, biology, engineering, and broader science, including physics, astronomy, Earth science, and environmental science.
- Treat the original ten missions as an expandable starting collection. Introduce new subjects alongside existing plans; do not wait for the computing/maths roadmap to finish.
- Choose a varied subject mix across releases. Cross-disciplinary missions are welcome with one explicit primary learning objective.
- Teach through observation, prediction, virtual experimentation, evidence, and design iteration. Preserve the shared treasure/mystery world and the approved visual quality across every subject.
- Verify scientific claims using authoritative educational or primary sources and record references in the mission documentation. Explain consequential model simplifications in optional learning/parent notes, and keep story magic distinct from scientific explanations.
- Use child-appropriate virtual chemistry and biology activities. Do not require real-world handling of chemicals or living specimens to complete a mission.
- Keep proposed science missions marked as ideas/planned until implemented and validated; preserve stable IDs and progress for existing games.

## Learning and reward correctness
- Each mission needs one explicit learning objective and a meaningful, testable sigil criterion.
- Distinguish an input collision from reusing the same input. Avoid presenting weak teaching hashes/ciphers as secure.
- Failure should offer another attempt; no lost lives, shame, forced timers, or punitive streaks.
- Award sigils idempotently through `OrionProgress`. Restart/replay must not erase collection data.
- Preserve existing storage keys, stable mission/sigil IDs, and unknown saved IDs. Use a migration for any necessary schema change.
- Storage failures must not crash the game or falsely promise a saved reward.

## Implementation
- Use the static stack unless a requested capability requires more. No unnecessary frameworks or dependencies.
- Mission definitions belong in `dist/missions.js`; derive collection and availability counts from the registry.
- Keep public assets in `dist`; use relative paths so Cloudflare Pages root hosting and local previews work.
- Treat the registry as developer-authored data. If external/user content is introduced, render it safely rather than interpolating untrusted HTML.
- Support keyboard, touch, visible focus, readable type, reduced motion, mobile widths, and accessible dialogs/status announcements.
- Keep secrets and personal/school information out of the public repository. No telemetry or third-party account requirements.

## Validation and delivery
- Check JavaScript syntax and relative asset/page references.
- Test meaningful success, failure, invalid input, duplicate rewards, restart, reload persistence, and corrupted/unavailable storage paths when affected.
- Confirm hints begin hidden and only appear after explicit interaction.
- Verify mission navigation and registry counts; do not add tests that merely mirror styling.
- Update PROJECT.md and README.md when behavior, scope, storage, or deployment changes.
- Cloudflare Pages is the authorized host. Commit and push requested website updates to `main`; inspect the Cloudflare Pages deployment before reporting the live update as complete. GitHub hosts the source repository and CI only. Do not re-enable GitHub Pages.
- Never deploy to the legacy Sites host or change repository visibility without a user request.
- Report what is playable versus planned, the live URL, and any material limitations accurately.

## Games in one repository
- Store games under `dist/games/<topic-name>/` as ordinary tracked files; no submodules or separate game repositories.
- Load shared language and progress helpers from `dist/shared/`; do not duplicate them.
- Commit/push all changes in this master repository. Cloudflare Pages publishes the hub and games together.
- Use relative links for game navigation and shared assets; hash gameplay is at `/orion-games/games/orion-hash/`.
- Preserve the imported hash history and stable storage keys.

## English and Traditional Chinese
All user-facing content must support English (`en`) and Traditional Chinese (`zh-Hant`), including mission stories, controls, status messages, rewards, progressive hints, parent explanations, accessibility labels, and page titles. All pages use `dist/shared/i18n.js`. Persist the preference under `orion-expedition-language`, shared on the current hosting origin. Browser language determines the first visit; stored preference takes precedence. Switching language must preserve the current puzzle, hint depth, input, and sigils. Every future mission must meet this requirement before becoming playable.

## Reset collection
The hub provides a bilingual “Reset all sigils / 重設所有符印” button with confirmation. It resets the entire browser-local collection, including unknown/future sigil IDs, through `OrionProgress.reset()`. Cancellation changes nothing. It preserves language preferences and other browser data. Save failure leaves the collection unchanged and reports failure. Open game tabs refresh their reward display on the storage event; gameplay can earn rewards again afterward. This explicit full-collection reset is the exception to the normal rule that replay/restart preserves earned sigils.

## Mission cards and new puzzles
Available mission cards are clickable across their entire area with keyboard link support; planned missions remain inactive. With no saved puzzle, the hash game starts with target 0 and original 1234. Reset all sigils in the hub generates a target hash different from the previous target; the game loads that saved target and a matching original code. Acceptance, hidden hints, worked examples, and parent notes must use the current target. Relock retains the same puzzle for collision exploration; restarting preserves collected sigils and hides hints again.

## Collection reset and puzzle target
The shared progress record also includes `hashTarget` (integer 0–9; legacy records default to 0). Reset all sigils clears rewards and chooses a target different from the previously saved target. The in-game Restart adventure button has been removed. A fresh game visit loads that target; open tabs and restored pages synchronize it, clear current attempts, and hide hints. Language and other browser data remain unchanged. Failed collection-reset saves leave both rewards and target unchanged.

## Passcode clearing
After submitting a code, clear the input after two seconds without resetting the puzzle, result, or reward. New typing/keypad input cancels the pending clear so it never erases a fresh attempt. There is no in-game Restart adventure button. Relock keeps the current puzzle; only the hub’s full collection reset requests a different saved target.

## iPad play layout — 2026-09-25
All playable missions use the shared tablet workbench: session seal progress at the top, the experiment and touch controls on the left, and readings, observations, rewards and compact story artwork on the right. Keep these two columns at iPad portrait and landscape widths (700px and above); phones stack experiment then results. Chemistry collection trays appear in the result panel. Preserve at least 44px touch targets, keyboard alternatives and hidden hints. The hub shows the sigil collection above the mission introduction. Future missions should use `shared/play-layout.css` and `shared/play-layout.js` or follow the same arrangement. Check both languages at 768×1024 and 1024×768, as well as phone width. Progress shows seals completed in this play session; collection remains browser-persistent.

## Direct balance and top scene — 2026-09-25
All six mission pictures now sit directly above the top progress bar, retaining their live scene status and seal displays; experiments remain on the left and results on the right for tablets. Future missions must follow this arrangement. The Counterweight Vault shows live tilt without predictions or a release button. Release a drag or finish a slider adjustment at balance to record it. Drag horizontally for position, vertically up/down for block count on the final seal; sliders and +/− remain accessible alternatives. Cancelled drags restore both settings and cannot earn a seal. The final challenge still requires two distinct balanced designs.

## Random challenges on reset — 2026-09-25
Reset all sigils now atomically changes the hash target and a persistent variant for every other playable mission, excluding each immediately previous variant. Existing collections without variant fields use the original questions. Replay chooses a different variant for that mission without erasing sigils. Reloads retain saved questions; language changes and unrelated rewards do not reroll them. Open tabs synchronize on storage/pageshow. Failed collection resets change neither questions nor rewards. When replay storage is blocked, the new variant works for that session but cannot persist across reloads.

Variant banks: Moonlit Letter (10 message/shift sets), Starlight Tower (10 number sets), Counterweight Vault (5 solvable load sets, each with two or more final balanced designs), Crystal Workshop (3 material/collection-goal sets), Sleeping Seed Vault (2 contrasting comparison sets). Hints, pictured goals and success checks derive from the selected set in both languages. Science variants reuse the documented material properties and bean model; they change experimental conditions or collection goals, not scientific rules. Taking a fresh chemistry sample retries the current problem; relocking the hash gate retains the puzzle for collision exploration. Future games must provide non-repeating reset variants, solvability checks, and generated hints before publication.

Mist Keeper adds eight persistent three-shore target sets. Retry keeps the current target; full replay and collection reset change every shore target. Preserve interval-based elimination, unlimited attempts, and three-boat sigil criteria.

Lantern Circuit adds six persistent circuit sets and sigil `spark`. Preserve complete-loop correctness and separate branch versus shared-switch behavior. Highlight only paths through lit lamps; never imply an open branch carries current. This is an ideal on/off model, not a brightness/current simulation. Panel retry retains the problem; replay/reset changes the full set without changing physical rules.

## One visible progress display — 2026-09-27
All games show progress in the top artwork only. The duplicate counter/bar row beneath it is visually hidden, with its text retained for screen readers. Viewport-fitted games reclaim the removed row for play space. Future missions must follow this single visible progress arrangement.


## Completion discoveries — 2026-09-27
All eight playable missions open a child-friendly bilingual discovery dialog on session completion. Shared `discovery.js` / `discovery.css` provide three illustrated animated steps, a short explanation and an optional thinking question. Examples are labelled; they do not claim to be the current randomized question. The dialog does not award or save rewards. It appears once per completed session, can be closed with Escape or the visible controls, and can be reopened from results. Replay or collection reset hides it until completion again. The hash game shows it on the first opening and keeps it available during collision exploration.

Use native modal focus containment, an in-dialog language switch, 44px controls, manual back/next, pause/replay, and a scrollable small-screen layout. Automatic steps run once, seven seconds apart; reduced-motion users get manual steps by default. No third-party video, accounts or network requests are needed. Future games must provide a similarly understandable post-completion explanation, keeping it hidden before success. Science explanations retain the model limits documented in SCIENCE.md.

## Bridge of Truth — 2026-09-28
The planned `bridge` mission is playable at `games/orion-logic/`, sigil `truth`. Keep AND, inclusive OR and single-input NOT accurate; NOT ignores and hides B. Require every input combination and correct rule identification before awarding each seal. Repeated combinations cannot fill new evidence rows. Six persistent permutations change whole-mission guardian order on replay/full reset without altering truth tables. Keep the post-completion discovery lesson, shared helpers, saved-sigil retry and one visible progress display in the artwork.

## Water forms — 2026-09-29
`orion-water` uses sigil `transformation` and six persistent three-trial journeys. Preserve the distinction between invisible water vapour and cloud droplets; label dot illustrations as a model. Warming/cooling represents complete changes with sufficient time, not fixed temperature steps. No pressure, volume, mixed phases or direct solid/gas transitions are simulated. Each journey includes all four adjacent phase changes. Keep all three target-form stores necessary for reward and preserve existing collection/reset/discovery helpers.

## Crystal Express — 2026-09-30
Mission `train` uses the `sort` variant key (six sets) and stable `order` sigil. Keep ascending/descending comparisons inclusive of equal values. All three trains must be correct before reward; any valid swap sequence is accepted. Retry restores the same current train, replay changes labels while retaining sigils, and collection reset uses the shared helpers. Preserve keyboard/touch two-carriage selection, cancellation by selecting the same carriage, bilingual generated hints and completion discovery. Do not describe the swap log as comparison cost or an optimality score.

## Prism Lantern Vault — 2026-10-01
Mission/variant `light` uses six sets and sigil `radiance`. Preserve exact additive RGB outcomes and all-three-seal reward. Fixed balanced lights: red+green yellow, red+blue magenta, green+blue cyan, all white, none dark. Keep colour names beside swatches and on/off text with toggle semantics. Never imply these are paint-mixing rules or a prism dispersion simulation. Preserve shared reset, storage-failure honesty, bilingual hints and post-completion discovery.

## Gem Balance preservation
Keep `balance` as both mission and sigil ID. Equal-arm pans compare `gems × guessed value + extra blocks` with the given total. This is substitution in an equality model, not changing a real gemstone’s mass. All three puzzles must pass before award. Keep six non-repeating reset/replay sets, accessible slider and buttons, hidden clues, bilingual completion lesson and honest failed-save retry.

## Sunstone Courtyard — 2026-10-03
Keep `shadows` mission/variant and `sunshadow` sigil stable. Four cardinal light directions map to opposite shadows; low/high light maps to long/short. Require both attributes for all three seals before award. Preserve eight reset/replay sets, shared progress and bilingual discovery. This is a freely movable virtual parallel light, not a Sun-path, season or clock simulation. Keep the pillar fixed, the ground level, the dashed target visually distinct, and qualitative length labels available without relying on shape alone.

## Mission-map background — 2026-10-03
The hub opens with the collection and mission cards, without the introductory hero panel or separate Treasure Gate call-to-action. Reuse the approved lost-city gate artwork as a full-viewport decorative background, with dark readable panels and responsive framing. Keep every available mission independently clickable and retain bilingual controls.

## Visible sigil overview — 2026-10-03
The mission title/count and sigil collection share one compact panel. Show all sigils directly as small labelled icons, with gold and a check mark for collected sigils and accessible bilingual collection states. No disclosure hides the collection. Reset all sigils sits beside the language selector in the top header; preserve its confirmation and shared reset behavior.

## Icon-only sigils — 2026-10-03
Sigils are 44px icon buttons without permanent name labels. Hover, keyboard focus or tapping reveals the bilingual name, collection state, mission title and story in a tooltip. Hover/focus adds a soft glow and lift; reduced motion disables movement. Escape dismisses descriptions. Preserve gold/check-mark earned indicators and the header reset control.

## Clockwork Fox — 2026-10-04
Preserve mission/variant `fox`, eight sets, and `footprint` sigil. Commands use absolute screen directions and repeat one movement one to three times. Check every expanded step for collision; never jump hedges. Success requires ending at the treasure after all commands in all three gardens, not merely touching it. Repeats are optional, and valid nonoptimal routes are welcome. Cancel pending run callbacks on stop, reset, replay and pagehide; language changes must preserve the running program. Keep both languages, shared discovery/progress and one top artwork progress display.

## Gearkeeper’s Vault — 2026-10-05
Keep `gears` mission/variant (six sets) and `motion` sigil stable. Model external spur gears: fixed 12-tooth clockwise driver, output 6/12/24 teeth giving 2×/1×/½× speed. Each mesh reverses direction; adding one simple idler restores driver direction without changing output speed ratio. Require both attributes for all three seals. Preserve pause/reduced-motion support, numeric/direction labels, shared reset/replay/progress and bilingual discovery. Artwork is decorative; do not imply the simplified tooth shapes are a manufacturing design.

## Broken Star Signal — 2026-10-06
Preserve `signal` mission/variant (eight sets) and `starspeech` sigil. Even parity includes all four data bits and the checking bit. One odd number of flips triggers an alarm; an even number does not. Never equate no alarm with unchanged data or claim single-row parity can locate/repair an error. All three experiments are required. Count distinct final differences, not clicks; changing a lamp invalidates the previous test. Preserve shared reset/replay, bilingual hidden hints and completion discovery.

## Living Tapestry — 2026-10-07
Preserve `foodchains` mission/variant (six sets), `connection` sigil, and all-three-habitat reward. Arrows point from food to consumer, never toward an animal’s prey. Show the three documented chains as examples, not full diets or food webs. No population forecasts or universal claims that all ecosystems begin with sunlight. Reset/replay changes the whole habitat order and card layout; individual chains recur. Preserve touch/keyboard card selection and removal, hidden progressive hints, both languages, shared discovery and storage failure handling.

## Heart of the Labyrinth — 2026-10-08
Preserve `maze` mission/variant (six sets) and `wisdom` sigil. Minimize summed positive passage costs, not hops or drawn length. Accept all tied least-cost routes; require all three maps for reward. Undirected passages, fixed fictional energy costs, no repeated rooms. Keep tap/keyboard room selection, undo/clear, hidden clues, bilingual discovery, saved variants and failed-save handling. All initial planned missions are now playable; future daily missions should extend the world with varied subjects.

## Second expedition queue — 2026-10-08
Read ROADMAP.md alongside PROJECT.md when selecting the next daily mission. It reserves ten new mission/sigil IDs and defines stories, interaction, reward criteria, variants and model boundaries. Follow its varied subject order where practical, resume unfinished releases first, and update the roadmap on release. Keep planned missions documentation-only until playable and validated; do not add empty hub routes. Verify scientific sources during implementation. The roadmap is expandable, not a stopping condition for daily releases.

## Sunken Harbour — 2026-10-09
Preserve `buoyancy` mission/variant (six sets) and `afloat` sigil. Average density uses total mass divided by sealed outer volume; fixed water is 1 kg/L. Distinguish surface floating, neutral submersion and sinking. Trial two requires recorded evidence of both sinking and floating at unchanged mass; one observation or repeated identical tests cannot satisfy it. Final trial requires smallest whole-litre volume, not any floating result. Keep quantitative labels, keyboard/touch sliders, reduced-motion support, bilingual discovery and shared storage/reset contracts. Next roadmap mission: pollination.

## Nectar Courier — 2026-10-10
Preserve mission/variant `pollination` (six journeys), sigil `blossom`. Only a different compatible apple donor delivered to stigma solves each trial; require all three. Pollen on stigma can be transferred even when incompatible: distinguish transfer from compatibility and later fertilization. A/B/C are explicitly selected compatible same-bloom varieties, not all apples. Keep visible pollen, keyboard/touch choices, bilingual hidden clues/discovery, failed-save retry and shared reset contracts. Next roadmap mission: fractions.

## Mosaic Treasury — 2026-10-11
Preserve `fractions` mission/variant (six journeys), `unity` sigil. Equal-sized whole rectangles, equal-area cells, exact cross-product equality. Every seal requires a denominator different from target; final seal requires two distinct valid denominators. Duplicate layouts cannot advance evidence. Repartitioning retains evidence, explicit trial clear removes it. Preserve keyboard/touch choices, bilingual state/hints/discovery, shared reset/replay and honest save retry. Next roadmap mission: solutions.

## Shared favicon — 2026-10-11
Every hub/game HTML page uses `shared/favicon.svg` with a relative path and cache version. Preserve the gold arched treasure-gate icon with a central golden key on a dark teal tile; new missions should reuse it rather than blank or per-game placeholder favicons.

## Crystal Spring — 2026-10-12
Preserve mission/variant `solutions` (six journeys), sigil `clarity`. Fixed-temperature fictional Moon crystals dissolve at most 2 units per water cup. Conserve total solid + dissolved units. Exact capacity is saturated, even without residue; trial one needs spare capacity. Trial three requires observing residue before adding water. All three seals required. Adding ingredients invalidates observation but does not turn already dissolved material back into solid. Stir & wait represents equilibrium time, not increased solubility. Keep scientific limits, bilingual hidden hints/discovery, shared reset/replay, save-failure recovery and key favicon. Next roadmap mission: compression.

## Whispering Archive — 2026-10-13
Preserve mission/variant `compression` (six journeys), sigil `memory`. Pair = symbol/count, counts 1–9. Preserve order, exact reconstruction and one pair per maximal adjacent run for encoding. Decoding requires every original symbol; final comparison uses raw 1 slot/rune versus packed 2 slots/pair, accepting the correct smaller/equal answer. All three seals required. Keep visible shape/name labels, touch/keyboard editing, undo/clear, hidden hints, bilingual discovery and shared reset/save contracts. Never imply RLE always shrinks data or provides encryption. Next roadmap mission: moonphases.

## Moonkeeper’s Observatory — 2026-10-14
Preserve `moonphases` mission/variant (eight journeys), `orbit` sigil. Require exact phase, including waxing/waning side, in all three trials. Sun stays right; overhead motion is anticlockwise viewed above the north pole; Earth-view convention is north up. Ordinary phases are viewing geometry, not Earth’s shadow. Preserve projected terminator, explicit scale/orientation/eclipse limits, pointer cancellation restoring the start state, keyboard controls, hidden bilingual hints/discovery and shared save/reset contracts. Next roadmap mission: pulleys / Sky Crane.

## Completed mission cards — 2026-10-14
The hub dims and desaturates mission cards whose sigils are collected, restoring full brightness on hover or keyboard focus. Completed cards remain fully clickable for replay; collection reset restores normal styling through the shared progress render. Keep bilingual collected labels and the separate gold sigil collection indicators.

## Sky Crane — 2026-10-15
Preserve `pulleys` mission/variant (six journeys), `uplift` sigil. Fixed wheel has advantage one; movable plus redirecting fixed wheel has two supporting rope sections and advantage two. Force × rope distance must equal load weight × rise. First and second trials compare identical weight/height; second halves the force limit. All three lifts required. Cancelled drags restore rope travel and cannot earn; slider supports keyboard/touch. Preserve ideal-model boundaries, bilingual hints/discovery, reset/replay and failed saves. Completed hub cards remain dimmed. Next planned mission: strata / Fossil Staircase.

## Fossil Staircase — 2026-10-16
Preserve mission/variant `strata` (six journeys) and `deeptime` sigil. Require correct top-to-bottom order and the event marker in all three columns. Earlier deposits lie below later deposits only in the stated undisturbed sedimentary model. Fossil symbols are sample identifiers, not age clocks; the treasure event is fictional. Moving a layer clears the marker; cancelled/outside drags do nothing. Keep keyboard/tap arrows, bilingual hidden clues/discovery, non-repeating replay/reset and honest failed-save retries.


## Chance Compass — 2026-10-17
Mission/variant `probability` has six saved journeys; stable sigil `possibility` / Possibility / 可能. Twenty-eight missions are playable; Winter Lantern remains planned. Build three gem bags: a favored colour, equal chances, and a target fraction. Observe at least ten draws with replacement per bag and explain the next draw. Random outcomes never gate the reward. Changing the bag clears observations. Preserve cancellation of pending draws, non-repeating replay/reset, bilingual completion discoveries and shared storage. Artwork prompt and probability sources are in ARTWORK.md and SCIENCE.md.


## Winter Lantern — 2026-10-18
Mission/variant `insulation` has six saved journeys; stable sigil `warmth` / Warmth / 暖光. Twenty-nine games are playable; the second expedition is complete and daily releases should continue with distinct new ideas. Require three full fair comparisons: different jacket types at equal thickness, same jacket at different thickness, and a wrapped B meeting a target against unwrapped A. Final temperature comparisons must be correct. Keep container, content, initial temperature, ambient and duration fixed within each pair. Use the documented illustrative exponential cooling model; no heat source and no claim of measured material constants. Cancel timers on stop/reset/pagehide; changed inputs invalidate evidence. Preserve shared bilingual discovery, progress, reset/replay and failed-save recovery.


## Mirror Garden — 2026-10-19
Mission/variant `reflection` (six saved journeys), sigil `twinlight` / Twinlight / 雙光. Thirty games playable. Restore three gold-point patterns across vertical x=3, horizontal y=3, and diagonal x=y lines on a 7×7 grid (zero-based internal coordinates, rows downwards). Require exactly three reflected points in every garden; no reward from partial matches. Tap/keyboard buttons toggle blue gems; original and mirror-line cells are fixed. Silver cells mark the line through their centres, not a wide mirror band. Preserve distance, involution, solvability, bilingual hints/discovery, saved variants and shared reset/reward behavior. Continue daily expansion beyond the completed roadmap.


## Star Post — 2026-10-20
Mission/variant `packets` (six saved sets), sigil `delivery` / Delivery / 傳訊. Thirty-one games playable. Rebuild four numbered pieces in each of three deliveries: out-of-order arrivals, duplicate arrivals (with legitimate repeated symbols), and a missing piece requiring a numbered resend request. Reject duplicated sequence numbers, not equal payload symbols. Require every slot in exact order and all deliveries before reward. Clicking a filled slot with no selected packet clears it; changing language preserves slots, selection and resend state. This is a toy whole-packet protocol; actual TCP numbers bytes. Preserve shared reset/replay/storage/discovery contracts.


## Atom Treasury — 2026-10-21
Mission/variant `atoms` (six saved journeys), sigil `matter` / Matter / 物質. Supply whole diatomic molecule tiles to match a fixed target of two or four H2O, NH3 or HCl molecules. All three mosaics require equal counts of each element. Preserve fixed molecule composition, live labelled atom counts, 0–6 bounds, bilingual hints/discovery, shared replay/reset and honest save recovery. The model counts atoms, not reaction conditions, rates, shapes or energy; matching counts does not establish feasibility. No real chemical handling.


## Moonwing Archive — 2026-10-23
Mission/variant `keys` (six saved journeys), sigil `insight` / Insight / 明察. Identify three fictional beetles using a two-choice key over antenna tips, back spots and body shape. All three correct complete paths are required for reward. Preserve the 8→4→2→1 narrowing, reversible choices, accurate labelled drawings and fixed trait-to-name mapping. The eight names/species are invented: this key does not identify real beetles or represent evolutionary relationships. Preserve bilingual hidden dismissible clues, completion discovery, non-repeating replay/full reset, saved questions and honest save retry.


## Garden of Measures — 2026-10-24
Mission/variant `measures` (six saved journeys), sigil `measure` / Measure / 量度. Reshape rectangles with integer width/height 1–8. First match area and perimeter, then preserve area with less perimeter, then preserve the first perimeter with strictly more area. Require all three correct gardens. Accept rotated rectangles and all valid final designs. Preserve live unit-square/outer-edge drawings, keyboard/touch sliders, bilingual dismissible hints, shared discovery, save recovery and non-repeating replay/full reset. The flat model excludes fence thickness and plant spacing; decorative artwork is not to scale.


## Magnet Ferry — 2026-10-25
Mission/variant `magnets` (six saved journeys), sigil `compass` / Compass / 磁向. Two aligned bar magnets: fixed dock on the left, guided ferry on the right. Compare the facing ends; unlike poles attract left and like poles repel right. Flipping invalidates the current observation without deleting the test record. Require attraction, repulsion, then tests with both dock poles plus a correct hidden-pole identification. Hide both ends and colour clues on the final ferry magnet until success. Motion is symbolic, with no force/speed/distance claim. Preserve bilingual hints/discovery, shared replay/reset and honest save retry.


## Star Map Vault — 2026-10-26
Mission/variant `coordinates` (six saved journeys), sigil `wayfinder` / Wayfinder / 尋路. Locate two reversed ordered pairs and then a displacement destination. All three exact points required; sliders accept whole numbers 0–5. X increases right, Y increases up; points sit on crossings and the origin is bottom-left. The gold diamond marks the final starting point, not the answer. Preserve accessible sliders, bilingual hidden/dismissible hints and completion discovery, shared replay/reset, unknown IDs and honest failed-save retry. This flat puzzle map is not an astronomical coordinate chart.


## Cloud Cargo Vault — 2026-10-27
Mission/variant `stack` (six saved journeys), sigil `skyhold` / Skyhold / 雲藏. Plan loading so three batches unload in the requested order. Push adds at the top; undo and unloading remove only the top. Require a full load before delivery and all three exact output sequences before reward. Prevent duplicate/missing crates and loading/undo during unloading. Retry resets only the current batch; replay and full reset choose a different saved journey. Preserve bilingual hidden clues/discovery and shared reward/save contracts. The load-all then unload-all restriction belongs to this puzzle; general stacks allow interleaving operations. Crates represent data, not a physical safety model.


## Colour Spring — 2026-10-28
Mission/variant `dilution` (six saved journeys), sigil `tint` / Tint / 彩泉. Match a reference concentration, dilute with a fixed dissolved amount to half concentration, then prepare a larger batch at the same concentration. Require all three seals. Compare exact amount/volume ratios; accept every valid larger mixture. Dilution cannot reduce the starting volume or change solute amount. Preserve bilingual hidden clues, shared discovery, saved non-repeating replay/reset, unknown sigils and honest save retry. All solute is dissolved and evenly mixed in this ideal model; volume means final solution volume, not water alone. Shading is illustrative, not a measured colour scale.


## Echo Cavern — 2026-10-29
Mission/variant `echo` (six saved journeys), sigil `resonance` / Resonance / 鳴響. Restore three wall distances by matching recorded echo return times. Slider steps represent 17 metres; bounds are 17–170 m. Use the ideal fixed air speed 340 m/s and round-trip time 2d/v. Require all three correct chambers before reward. Moving the slider clears the old reading; retry keeps the same target. Preserve bilingual hidden clues/discovery, non-repeating saved replay/reset, unknown sigils and honest save retry. The silent pulse animation is illustrative and slowed, not a stopwatch. One ideal reflection only; real caves and temperature-dependent sound speed are outside the model. Lake artwork does not imply underwater sonar.


## Butterfly Conservatory — 2026-10-30
Mission/variant `butterfly` (six saved journeys), sigil `renewal` / Renewal / 蛻變. Restore three illustrated life-cycle mosaics, starting from different requested stages. Each picture is used once; order follows egg → caterpillar → chrysalis → adult, with adult → egg explicitly marked as a new generation. Undo and clear support exploration; require all three mosaics before reward. Preserve shared bilingual hints, discovery, idempotent rewards, save retry, non-repeating replay and collection reset. Generic drawings omit larval instars, durations and species differences; no specimen handling is required.


## Ramp Treasury — 2026-10-31
Mission/variant `ramp` (six saved journeys), sigil `ascent` / Ascent / 登高. Design three shortest whole-metre ramps within pulling-force limits. Sloping length is 2–10 m, height 1 m and weight 120 N; ideal steady force is 120/L. Require all three designs. Longer-than-needed ramps give informative retry feedback. Preserve shared bilingual clues/discovery, saved non-repeating replay/reset, unknown sigils and honest save recovery. The model omits friction and acceleration; N is force, not mass. Decorative mountain artwork is not a safety plan.


## Gem Caravans — 2026-11-01
Mission/variant `caravan` (six saved journeys), sigil `sharing` / Sharing / 均分. Split two whole-number gem inventories into the greatest number of identical packs with no leftovers. Slider accepts 1–12 packs. Every pack has the same red count and the same blue count; red and blue counts need not equal each other. Require all three inventories. Display each pack and colour-specific remainders live; distinguish leftover failures from valid but non-maximal splits. Preserve bilingual clues/discovery, saved non-repeating replay/reset, unknown sigils and honest save recovery. Box capacity, physical gem size and transport costs are outside this arithmetic model.


## Twin Lantern Vault — 2026-11-02
Mission/variant `xor` (six saved journeys), sigil `switchlight` / Switchlight / 轉光. Toggle a four-bit mask to transform an incoming lantern pattern into the target using bitwise XOR. Require all three exact patterns before reward. Each toggle changes one corresponding bit; toggling twice restores it. Preserve numeric on/off labels, keyboard/touch switches, bilingual hidden dismissible hints and completion discovery, saved non-repeating replay/reset, unknown sigils and honest save recovery. Lanterns model data bits, not physical light mixing or a wiring circuit; this puzzle is not secure encryption.


## Inkkeeper’s Archive — 2026-11-03
Mission/variant `ink` (six saved journeys), sigil `spectrum` / Spectrum / 色譜. Identify the ingredients of three fictional inks by comparing finished paper chromatograms with three known dye standards. Ruby, Amber and Sapphire have distinct spots at 2, 5 and 8 cm from the origin; the solvent front is 10 cm. All three exact ingredient sets required. Keep labelled distances, accessible symbols, reversible dye selection, bilingual hidden clues/discovery, shared replay/reset, unknown sigils and honest save retry. Same paper/solvent throughout. Real substances may overlap; a matching spot alone does not prove identity. This is a virtual comparison, not a real-time separation or chemical recipe.


## Dawn Observatory — 2026-11-04
Mission/variant `dawn` (six saved journeys), sigil `daybreak` / Daybreak / 破曉. Rotate Earth with a slider or forward-turn button to match three observations of sunrise, noon, sunset or midnight. View from above the North Pole, Sun on the right, anticlockwise rotation, observer on the equator. Require all three observations. Preserve bilingual hidden clues and completion discovery, saved non-repeating replay/reset, unknown sigils and honest save recovery. Fixed sunlight, no tilt, atmosphere, seasons or orbital motion; not to scale. Positions represent local solar phases, not time-zone clock readings.


## The Walled Garden / 圍牆花園 — 2026-11-05
Six saved journeys of three rectangular planting beds. A fixed number of unit fence pieces encloses a changing number of unit squares. Both orientations of a correct rectangle earn credit. The third bed uses the largest area for its fence length. Award Moonflower / 月華 only after all three beds. Model assumes whole positive side lengths, negligible wall thickness and one seed per unit square.


## The Lantern Ferry / 燈火渡輪 — 2026-11-06
Mission/variant queue (six saved journeys); unique Boarding / 登船 sigil, boarding. Join at the back and board from the front. Arrivals and departures may interleave, and boarded travellers cannot join again. Three exact ticket sequences earn the sigil. Undo removes the latest waiting arrival as an explicitly documented puzzle-editing aid, not a queue operation. One FIFO line, no priority system or physical capacity simulation. Preserve bilingual hints, discovery overlay, saved replay/reset, unknown sigils and save-failure recovery.


## The Springkeeper’s Gate / 彈簧守護者之門 — 2026-11-07
Mission/variant `springs` (six saved journeys); unique `elastic` / Elastic / 彈力 sigil. Adjust pulling force from 0 to 12 N to align three spring tips with target extensions. Stages use stiffnesses 1, 2 and 3 N/cm; extension equals force divided by stiffness. Extension means extra length, not total spring length. Model shows static equilibrium within the proportional range, with no oscillation, friction or permanent deformation. Require three successful alignments before awarding. Preserve bilingual hidden clues and discovery, saved non-repeating replay/reset, unknown sigils and honest save recovery.


## The Prime Gem Archive / 質數寶石檔案館 — 2026-11-08
Mission/variant `primes` (six saved journeys); unique `indivisible` / Primeheart / 質心 sigil. Classify three gem counts using rectangular arrays. A composite answer requires an observed filled rectangle with both dimensions greater than one; a prime answer requires testing every offered row count (2 through n−1). The number 1 is neither; 2 is prime and has no intermediate row counts. Preserve exact gem counts and visibly empty dashed spaces, bilingual hidden clues/discovery, saved non-repeating replay/reset, unknown sigils and save recovery. Every tray must be classified correctly before reward. This is positive whole-number factor exploration, not a fast primality algorithm; decorative gem sizes do not affect counts.


## The Pea Keeper’s Conservatory / 豌豆守護者的溫室 — 2026-11-09
Mission/variant `inheritance` (six saved journeys), sigil `heritage` / Heritage / 傳承. Restore three 2×2 offspring charts by combining the top and side parent alleles. Tap or keyboard-cycle each box through blank, PP, Pp and pp; require all four exact combinations in all three crosses. P is dominant purple and p recessive white in this simplified single-gene pea flower model. Every box represents one equally likely gamete combination, not one guaranteed plant in a batch of four. Preserve bilingual hints/discovery, focus after cell cycling, saved non-repeating replay/reset, unknown sigils and honest save retry. No real breeding or handling of specimens is required.


## The Indicator Lantern Lab / 指示燈籠實驗室 — 2026-11-10
Mission/variant `ph` (six saved journeys), sigil `indicator` / Indicator / 辨色. Test three fictional aqueous samples per lantern and select the acidic, neutral, then alkaline sample. Require all three readings and the correct selection in each of three stages. At 25 °C, below pH 7 is acidic, 7 neutral and above 7 alkaline. Readings start hidden; bottles have identical untested appearance. Category colours are symbolic, not a real indicator chart. Preserve bilingual progressive clues/discovery, keyboard focus, non-repeating replay/reset, unknown sigils and honest save recovery. No real chemical handling, mixing or drinking is required.

## The Harbour Bell Tower / 海港雙鐘樓 — 2026-11-11
Both bells chime at minute zero. Move the clock through whole minutes and find the first later shared chime in each of three locks. Only the smallest positive common multiple opens a lock. Six saved journeys use stable mission ID `bells` and award `unison` / 齊鳴 once. The latest five positive chimes for each bell remain visible in the log.

## The Pixelwright’s Workshop / 像素工坊 — 2026-11-12
Decode a three-row plan, repair two flipped tiles and encode a reference mosaic. All nine positions must match at each stage to earn Pixelweave / 織像. Six saved journeys use mission ID `pixels` and sigil ID `pixelweave`.

## Interactive adventures
Design for Orion’s first minute. Put the latest playable entry first in dist/missions.js with its cover filename for Today’s adventure. Keep the collection collapsible and play immediately accessible. Check recent releases and vary the core play mechanic. Give Orion a meaningful action on a visible object within the first phone screen. Let him build, steer, connect, rearrange, or experiment, with immediate visible cause and effect in the scene, undo or free retry and a short goal. Avoid relying on a static illustration with a table, sliders or answer buttons alone. Make touch, keyboard and reduced-motion play equivalent. Integrate a story-specific animated payoff and the shared discovery chest. Include solvable non-repeating randomized replays and an optional extra challenge tied to the learning concept in addition to the shared bonus. Keep rewards independent of bonuses. Verify first-screen play, visible changes, replay variety, bonus solvability and celebration on phone and desktop in both languages.
Include shared/passage.js before shared/discovery.js. Keep the cover field and test with node tests/passage.cjs.

Keep the topic guide current. Run node tools/topics.cjs after adding or changing a mission and include the refreshed dist/orion-topics.csv. Update the missions.js version in topics.html as well as index.html. When using the shared side quest for the extra challenge, register a distinct activity in dist/shared/trials.js keyed by the game's folder suffix, load trials.js and explorer.js after the main game, and check both languages with node tests/trials.cjs.
