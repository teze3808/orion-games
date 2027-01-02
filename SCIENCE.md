# Science references and models

## Counterweight Vault (2026-09-22)

Learning objective: use load and distance from a pivot to predict a lever’s initial turning direction and find balanced designs.

Sources checked on 2026-09-22:
- [OpenStax Physics 9.3: Simple Machines](https://openstax.org/books/physics/pages/9-3-simple-machines): lever arms, fulcrum and unequal loads on a seesaw.
- [OpenStax College Physics 2e 9.2: The Second Condition for Equilibrium](https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium): balance of opposing torques.

For a horizontal rigid beam with downward loads, torque magnitude is force × distance from the pivot. Identical blocks, uniform gravity, and equal spacing let us cancel common mass, gravity and spacing factors and compare block count × position. Equal products yield zero net torque. The center support supplies the upward force.

Implementation uses a beam of negligible weight, a frictionless pivot, and loads fixed at marked positions. The displayed ±9° tilt is an explanatory direction indicator, not an integrated motion or physical stopping angle. The beam returns to a held horizontal position whenever the user changes a setting. The generated chamber is story artwork, not a scientific diagram. Glowing seals and the treasure reward are fictional.

Stage solutions: 2 blocks at distance 3; 2 blocks at distance 4; then any two distinct pairs from (2,6), (3,4), (4,3). A correct balanced prediction is required. Automated tests enumerate every selectable configuration against these expected solutions, along with incorrect predictions, duplicate designs, language changes, replay, reset, persistence and failed saves.

## Crystal Alchemist’s Workshop (2026-09-23)

Sources consulted on 2026-09-23:
- [Penn State MRSEC: Mystery Mix](https://www.mrsec.psu.edu/education-outreach/public/museum-kits/materials-matter/mystery-mix): magnetic iron and nonmagnetic silica sand.
- [Royal Society of Chemistry: Separating sand and salt by filtering and evaporation](https://edu.rsc.org/experiments/separating-sand-and-salt-by-filtering-and-evaporation/386.article): educational source for separating insoluble sand from salt solution, then recovering salt by evaporation (search-indexed text; direct page returned 405).
- [RSC filtration teaching infographic](https://edu.rsc.org/infographics/how-to-teach-filtration-evaporation-and-crystallisation-at-11-14/4022681.article): filter retains sand; dissolved solute remains with liquid, and evaporation can recover solute.

The model tracks ingredients across working vessel, magnet tray, filter and air. It conserves each ingredient within a trial. Quartz sand is insoluble, iron magnetic, and salt initially dissolved in the final sample. Filters do not catch dissolved salt. Evaporation moves water to air as vapour, leaving solids; it does not destroy water. This idealized model ignores losses, solubility limits, impurities, apparatus handling and elapsed evaporation time. A dry mixture cannot be separated by this liquid-filtration tool. Fresh sample resets discard the trial, not matter within a trial. No physical experiments, flames, chemicals or drinking are requested. Filtered water is not necessarily potable. The cabinet glow and alchemist story are fantasy. Ingredient labels are schematic, not visible grains of dissolved salt.

Automated tests cover all stage goals, incorrect ordering and recovery, bilingual hints, save failure/retry, idempotent rewards, reload and collection reset.

## Starlight Tower (2026-09-24)
Source checked: [CS Unplugged — Binary numbers](https://www.csunplugged.org/en/topics/binary-numbers/), University of Canterbury Computer Science Education Research Group. Binary uses two states/digits; computers encode different kinds of information using bits. Our original lamp puzzles apply binary place values 8, 4, 2, 1.

The model represents only non-negative integers 0–15 with four bits, most significant bit on the left. Each lit lamp contributes its position value; unlit lamps contribute zero. All 16 patterns have distinct values. Leading zeroes retain the four-lamp display without changing the number. The game does not model signed integers, fractions, electrical circuits or transmission timing. Lamps and a rising star path are narrative devices, not a claim about computer hardware. Worked examples and these simplifications are available in bilingual completion notes.

Reward criteria: 0101 sent for 5; 1010 sent for 10; answer 13 for the fixed received pattern 1101. Tests independently enumerate all 16 values and cover retries, invalid input, fixed received lamps, language changes, reward persistence, idempotency, reset and storage failure.

## Sleeping Seed Vault — biology (2026-09-25)
Learning objective: distinguish germination from healthy seedling development, and isolate the tested variable in a comparison. This is an idealized bean model, not a universal model for all seeds.

Sources checked 2026-09-25:
- [University of Illinois Extension, Great Plant Escape: Germination](https://web.extension.illinois.edu/gpe/case3/c3facts3.html): water, oxygen and suitable temperature; species-dependent light requirements; dry conditions and oxygen limitations from excessive watering.
- [Science Centre Singapore, Ready Steady Science: Life Cycle of a Plant](https://www.science.edu.sg/docs/default-source/scs-documents/resources/ready-steady-science/ready-steady-science---life-cycle-of-a-plant.pdf?sfvrsn=d616df59_4): bean germination and light/dark comparisons. Scope its bean example to this model; do not generalize absence of light requirements to all seeds.
- [Arizona State University, Watching Seeds Germinate](https://askabiologist.asu.edu/content/pocket-seed-viewer): bean/pea observation using moist rather than dripping media and matched light/dark comparisons.
- [RHS, How to help a poorly houseplant](https://www.rhs.org.uk/plants/types/houseplants/how-to-help-a-poorly-houseplant): insufficient light can produce pale, weak and spindly growth.

Model: viable matching beans; same starting stage, soil, suitable warmth, ventilation and time. Moist seeds sprout in either light condition; persistent dryness or flooding prevents successful growth in the modeled trial. Moist seedlings become green with suitable light and pale/elongated without it. This categorical model does not calculate growth rate, survival probability, exact water volume or a real elapsed number of days. The pictures show states, not precise colour/size predictions for each environment. The exposed seed is a visual symbol, not planting-depth advice. Waterlogging is treated as sustained, not a brief soak. Germination uses seed reserves; leafy growth needs light for photosynthesis. Other species have different dormancy and light requirements. Virtual growing time is compressed; cabinet glow and sigil are fantasy.

Fair-test criterion: final A is a moist lit seed. Only moist dark B is accepted, with the prediction that both sprout. Identical light is rejected even when both sprout, and dry/flooded B is not accepted as a controlled test of light. Stage 1 locks lighting; stage 2 locks moisture. No real chemical handling or living specimens are required.

## The Mist Keeper — ordered search (2026-09-26)
Source: [NIST Dictionary of Algorithms and Data Structures: Binary search](https://xlinux.nist.gov/dads/HTML/binarySearch.html), checked 2026-09-26. Binary search repeatedly checks a midpoint of ordered data and keeps the appropriate half. The game uses contiguous integer cave numbers and one fixed target per shore. Feedback always compares numbers, not geographic directions; “higher” means a larger number. A failed guess removes itself plus the impossible side. Selecting either middle of an even interval is valid. Floor-midpoint search finds every target among 8, 16 and 32 caves within 4, 5 and 6 queries respectively; exhaustive tests verify this bound. Any evidence-consistent search can earn the reward; efficiency is optional discovery, not a penalty. Boats, cave art and clearing mist provide story context; the ordered button chart is the abstract computational model. No claim is made that actual caves form an ordered search structure.


## Lantern Circuit — 2026-09-27
Objective: infer whether each lamp has an uninterrupted path between the two battery terminals. The first panel puts two switches in one loop; later panels use separate lamp branches, then a common supply switch. Every available switch configuration is checked against an independent graph-traversal oracle in `tests/circuits.cjs`.

Sources checked 2026-09-27: [U.S. Energy Information Administration, Batteries, circuits and transformers](https://www.eia.gov/energyexplained/electricity/batteries-circuits-and-transformers.php), section “Electricity travels in circuits”, supports the complete path and open/closed switch explanation. [BBC Bitesize Physics podcast transcript](https://bam.files.bbci.co.uk/bam/live/content/zn263qt/transcript) distinguishes one series loop from parallel branches. No quantitative brightness claims are made.

Simplifications: ideal battery, ideal wires and switches, identical functional lamps, steady on/off results only. No resistance values, battery depletion, heat, current magnitude or transients are simulated. Gold indicates a complete path through a lit lamp; it is not a visualization of moving charge. Battery polarity is shown but no direction of current is animated. Every current path includes a lamp; users cannot create a short circuit. The generated lantern gallery is atmosphere, not a wiring guide. Star-chart magic and sigils are fictional. This is entirely virtual and requires no real electrical equipment.

## The Bridge of Truth — 2026-09-28
Objective: infer AND, inclusive OR and unary NOT from complete input/output evidence. Source checked 2026-09-28: [Microsoft MakeCode — Boolean](https://makecode.microbit.org/blocks/logic/boolean). AND is true only when both inputs are true; OR is true when either or both are true; NOT reverses its single input. The model maps gem present/absent to true/false and permission to cross to the output. NOT uses only socket A; B is absent and cannot affect its result. Each guardian requires all four two-input combinations, or both single-input combinations, before a rule choice can earn a seal. Repeated tests do not count as new evidence. All three correctly identified rules earn the Truth Sigil.

Six permutations change guardian order without changing logical meanings. This is a Boolean reasoning model, not a simulation of structural engineering, electricity or physical gem properties. The owls, bridge movement and sigil are story magic. Wrong rules permit unlimited correction; no prediction gate or time limit. Unit tests compare all truth table rows to an independent expected table, cover all six orders in both languages, and test persistence/reset/save failure. Existing future sigils are preserved.

## The Cloudkeeper’s Vault — 2026-09-29
Sources checked: [USGS Condensation](https://www.usgs.gov/water-science-school/science/condensation-and-water-cycle), [USGS Evaporation](https://www.usgs.gov/water-science-school/science/evaporation-and-water-cycle), and [USGS water-cycle diagram](https://water.usgs.gov/edu/watercycle-kids-beg.html). The mission teaches water’s solid, liquid and gaseous forms; melting, freezing, evaporation and condensation. Evaporation does not require boiling; water vapour is invisible. Clouds contain droplets or ice crystals. The same water remains water after its form changes.

This is an abstract full-transition model. Warm & wait advances ice → liquid → vapour; cool & wait reverses this route. Each action includes enough energy transfer and time for the selected complete change, not a fixed temperature increment. No temperatures, pressure, volume, mixtures of phases, phase equilibrium, heat capacities or rates are calculated. No matter escapes the virtual system. Direct solid/gas transitions are explicitly outside the model. Dot pictures symbolize invisible vapour, not visible droplets. The chamber and treasure are fantasy, not instructions for heating sealed vessels. No real experiment is requested.

Six permutations define three start/target pairs around a cycle. Each journey requires all four adjacent phase changes across its three trials. Reward requires reaching and storing all three target forms; a wrong form cannot earn a seal. Tests independently check every warming/cooling transition, all six journey solutions, rewards, storage failures and reset synchronization.

## Crystal Express / 水晶列車站 — 2026-09-30
Primary objective: arrange a finite list by a stated numerical order, using comparisons and pairwise swaps. Equal values are allowed side by side. Ascending is nondecreasing, descending is nonincreasing. The validator checks every adjacent pair; a pairwise swap preserves every original item.
Source reviewed: [CS Unplugged: Sorting Algorithms](https://classic.csunplugged.org/activities/sorting-algorithms/), accessed 2026-09-30. Supports ordering lists and comparing sorting methods. Gameplay and explanatory wording are original; no source artwork copied.
Scope: freely chosen swaps, not a prescribed selection/bubble sorting algorithm. The displayed log counts performed exchanges only; it does not count mental comparisons, computational complexity or minimum moves. Equal-labelled carriages are interchangeable for the reward; stable sorting is not taught. Six variants change numbers, retaining the task structures. The crystal train is fiction, not a railway mechanics simulation.

## Prism Lantern Vault — 2026-10-01
Objective: explore additive mixing of light from fixed red/green/blue sources on a neutral white screen in darkness. Model outcomes: R red, G green, B blue, R+G yellow, R+B magenta, G+B cyan, all three white, none dark. On/off states select ideal RGB channels, not pigment absorption. Display rendering varies by device; labels are authoritative in this model.
Sources reviewed 2026-10-01: [Exploratorium Color Mixing Lab](https://annex.exploratorium.edu/wsw/projects/color_mixing_lab/) and [UCSB Physics: Color mixing](https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/80.45.html). These support overlapping coloured light, secondary colours and balanced RGB white. Explanations are original; no source artwork copied.
Limits: balanced fixed source strengths, neutral screen, no ambient light, no wavelength/intensity/brightness simulation, shadows or pigment mixing. The title and vault are fantasy; no actual prism or spectral dispersion is modeled. No real lamps or lasers required. Six task sets change goal combinations/order, never the physical rules. Each set has two distinct secondary targets then white; reward requires all three explicit checks.

## Gem Balance — mathematics (2026-10-02)
Source: [University of Cambridge NRICH, Interactive Balance](https://nrich.maths.org/interactive-environments/interactive-balance), accessed 2026-10-02. Its educational balance supports numbers and number sentences on trays. Our original puzzles use equality and substitution: `x = total`, `x + extra = total`, `2x = total`. All generated solutions are integers 1–8 within the 0–9 control. Each block represents one abstract unit; gems within a puzzle are identical. New puzzles can use different gems. The visual tests an assumed gem value, not a physical mechanism that alters mass. Equal-length arms, equal pan masses and negligible friction are assumed. Tilt indicates comparison only, not a quantitative angle or torque simulation. No real materials needed. The completion examples are illustrative, not necessarily the current solution.

## Sunstone Courtyard — light and shadows (2026-10-03)
Sources accessed 2026-10-03:
- [NASA: Tropical Solstice Shadows](https://science.nasa.gov/solar-system/skywatching/night-sky-network/tropical-solstice-shadows/) explains minimal shadows when the Sun is overhead and observing shadows as scientific evidence.
- [NASA JSC: Finding North](https://eol.jsc.nasa.gov/SearchPhotos/Metadata/north.htm) describes the Sun position as opposite the direction from an object to its shadow end.
Model: one opaque upright pillar on horizontal ground, ideal parallel light, four azimuths and two elevations. Shadow direction is opposite the light azimuth. Low/high gives a 96/32-unit model length, consistent with the 3:1 ratio for 30°/60° elevations of the same pillar (angles are not part of the child-facing task). Finite pillar width is stylized; the central disk marks its base. No penumbra, clouds, multiple lights, reflected light, terrain, real time, location or seasons are simulated. The virtual sunlight can be moved freely, so this is not a prediction of the actual solar track or a sundial clock. The completion lesson distinguishes apparent solar movement caused by Earth's rotation. All play is virtual; optional notes say not to look directly at the Sun. Decorative artwork is atmosphere, not the measured experiment.

## Clockwork Fox — 2026-10-04
Computing objective: create, run and debug an ordered sequence of movement commands. A counted repeat executes the same movement one to three times; each step checks for a hedge, so repeats cannot jump obstacles. Completing all three gardens earns Footprint; using a repeat is an optional simplification, not a forced optimality condition. Programs must end on the treasure after all commands. The model uses absolute screen directions, a 5×5 grid, at most 12 command cards, and no robot orientation, sensors, inertia or nested loops. Eight rotations/reflections preserve reachability while changing every garden on replay/full reset. The decorative artwork is not the instructional grid.
Sources checked 2026-10-04: Scratch official Repeat block help, https://scratch.mit.edu/help/studio/tips/blocks/repeat/ (counted repetition); Harvard CS50 Scratch, https://cs50.harvard.edu/scratch/notes/6/ (loops); Scratch Foundation debugging strategies, https://resources.scratch.mit.edu/www/guides/en/ScratchLearningResource_DebuggingStrategies.pdf (observe, revise, retest). These support the programming model, not the fictional fox story.

## Gearkeeper’s Vault — 2026-10-05
Engineering objective: distinguish the effects of output gear size and an intermediate idler on rotational speed and direction. Driver: 12 teeth at one relative turn per time unit. Output choices: 6, 12 or 24 teeth; speeds are 2, 1 and 1/2 respectively. One external mesh reverses direction; two meshes restore it. The optional 12-tooth idler cancels out of the overall speed ratio. Reward requires both speed and direction for all three seals.
Model limits: ideal rigid external spur gears, equal tooth pitch, no slip; simplified tooth outlines. Shaft positions adjust automatically to maintain contact. Friction, torque, motor power, inertia and loads are omitted. The decorative generated workshop is not a mechanically verified construction diagram. Numeric and directional labels remain available when animation is paused or reduced motion is preferred.
Primary educational source: LEGO Education, Simple Machines Activity Pack, Teacher’s Notes — Principle Models: Gears, https://le-www-live-s.legocdn.com/downloads/MachinesAndMechanisms/MachinesAndMechanisms_Activity-Pack-For-Simple-Machines_1.0_en-GB.pdf (indexed gear/idler explanation checked 2026-10-05; full PDF exceeds the web reader’s size limit). Supporting source: Northwest Territories Education, Science Foundations, Basic Machines: https://www.ece.gov.nt.ca/sites/ece/files/resources/asm_-_science_module_1.pdf.

## Broken Star Signal — 2026-10-06
Objective: construct even parity and experimentally distinguish detection of one flip from the undetected two-flip case. Primary educational reference: [CS Unplugged — Error detection](https://classic.csunplugged.org/activities/error-detection/) (checked 2026-10-06), explaining redundant parity information. Our deliberately simpler single-row system has one parity bit across four data bits: total set bits modulo two is zero. Toggling any odd number changes parity; any even number preserves it. Unlike the source’s two-dimensional activity, this game cannot locate or repair errors. The original row appears solely as a learning reference; no encryption or real radio propagation is modelled. Fantasy lamps and treasure are story devices.

## Living Tapestry — 2026-10-07
Primary educational references checked 2026-10-07:
- [US EPA — Food Chains and Food Webs](https://www.epa.gov/sites/production/files/documents/foodchainsandfoodwebs.pdf): arrows show energy movement; producers, consumers and decomposers form connected food webs.
- [Pearson International Primary Science question paper](https://qualifications.pearson.com/content/dam/pdf/International-Primary-Curriculum/Science/2018/Exam-materials/JSC11_01_que_20211015.pdf): grass, rabbit and fox feeding chain.
- [Pearson International GCSE Science question paper](https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Science-Single-Award/2017/Exam-materials/4SS0_1B_que_20210427.pdf): oak leaves → caterpillars → blue tits, within a longer observed chain.
- [British Antarctic Survey — Small but mighty](https://www.bas.ac.uk/blogpost/small-but-mighty-the-antarctic-krill-that-feed-a-whole-ocean/): krill graze phytoplankton and Antarctic blue whales eat krill.
Model: three selected producer–consumer–consumer pathways, not exclusive diets. The oak leaf represents food made by the oak tree; phytoplankton are microscopic photosynthetic organisms, not all classified as plants. Sunlight provides energy for these producers to make food; it is not itself an organism or something animals eat. No energy quantities, ecosystem stability, population changes, seasons or decomposition are simulated. Real food webs have many more links and some ecosystems use other energy sources. Emoji are labelled symbolic UI illustrations, not species-identification or scale drawings. Treasure effects are fictional.

## Heart of the Labyrinth — weighted shortest paths
Source: [OpenStax, Introduction to Computer Science §3.5](https://openstax.org/books/introduction-computer-science/pages/3-5-sample-algorithms-by-problem), weighted shortest paths minimize the sum of edge weights. Checked 2026-10-08.
Rooms represent vertices; passages are undirected edges with strictly positive fixed integer costs. The game accepts every route whose sum equals the global minimum. Positive loops only add cost, so restricting trials to simple routes does not exclude an optimum. A tiny exhaustive path search implements the checker; the player is learning cost comparison, not the steps or performance of Dijkstra’s algorithm. Energy units are fictional, the drawing is not to scale, and this is not a battery or real navigation simulation. Six banks change the three-map journey; trials can recur across sets.

## Sunken Harbour — density and buoyancy
References checked 2026-10-09: [OpenStax University Physics §14.4](https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy) and [§14.1](https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure). Average density is mass/volume; buoyant force equals displaced-fluid weight. A sealed body less dense than its fluid floats; higher density sinks; equality permits neutral submersion.
Implementation assumes water density exactly 1 kg/L, total capsule mass including shell/cargo/air, and sealed rigid outer volume. In the ideal resize tool mass stays fixed. For a uniform upright model, floating submerged fraction is m/(rho*V); the illustration uses this ratio for vertical immersion. Neutral position is chosen for illustration; no unique equilibrium depth is asserted. Sink animation ends near the basin floor. Motion duration is decorative, not a prediction of speed/time. Ignore drag, surface tension, air buoyancy, leaks, waves, tipping and shell-strength limits. Gem icons symbolize cargo and are not individual kilogram counters. No home water experiment is required.

## Nectar Courier — pollination (2026-10-10)
Sources: University of Minnesota [From flowers to fruit](https://fruit.umn.edu/content/flowers-to-fruit) and [Pollen tube growth in apples](https://blog-fruit-vegetable-ipm.extension.umn.edu/2025/05/bloom-thinning-apples-how-pollen-tube.html). Apple cross-pollination needs compatible pollen and overlapping bloom; pollen delivery to stigma precedes pollen-tube growth and fertilization.

Model: A/B/C are selected mutually compatible apple varieties flowering together, not named cultivars or a universal rule. Pear pollen does not solve this apple task. Pollination is pollen transfer to stigma; it is not fertilization and does not guarantee fruit. Same-variety pollen can arrive at stigma but fails this orchard’s compatibility goal. Some plants self-pollinate, some use wind; avoid teaching all flowers need another variety or bees. Pollen is distinct from sugary nectar. One pollen type per bee and the enlarged flower diagram are simplifications; real bees can carry mixtures. Three seals and the opening chest are story magic. Entirely virtual, with no instruction to handle insects or substances.

## Mosaic Treasury — equivalent fractions (2026-10-11)
References: [Math Learning Center Fractions](https://www.mathlearningcenter.org/apps/fractions), equal-part bar/circle models; [OpenStax 1.5 Visualize Fractions](https://openstax.org/books/elementary-algebra-2e/pages/1-5-visualize-fractions), equal parts and equivalence. The denominator counts equal parts, numerator selected parts. Equivalent rational values cover equal area when the wholes are the same size. Our two rectangles have matching fixed dimensions and uniform grids; borders are guides rather than omitted area. No improper/negative fractions or mixed denominators within one panel. Repartitioning begins a blank design, not a claim that selected area automatically survives. More parts means smaller pieces of the same whole, not necessarily a greater fraction. Gate magic is fictional.

## Crystal Spring — 2026-10-12
Sources: [American Chemical Society, Using Dissolving to Identify an Unknown](https://www.acs.org/middleschoolchemistry/lessonplans/chapter5/lesson5.html) and [AACT, What’s the Solution?](https://teachchemistry.org/classroom-resources/what-s-the-solution). Solubility depends on substance, solvent and temperature; agitation changes dissolution rate, not the equilibrium solubility limit.
Moon crystals are fictional: at fixed temperature, 2 arbitrary solid units dissolve per cup of water. The whole-number capacity is a teaching model, not a claim about a real mineral. Equilibrium dissolved = min(total units, 2 × cups), preserving all material. Unsaturated means below capacity, including the possibility of dissolving more; exactly at capacity is saturated even with no remaining solid. Excess solid remains at equilibrium. Adding water increases total capacity at unchanged temperature. Stir & wait represents allowing enough time; stirring is not necessary for dissolution and cannot raise the limit. No evaporation, reactions, volume changes or temperature changes are simulated. Dots are enlarged unit symbols, not literal molecules. Decorative crystals and chest are fantasy. All play is virtual, without real mixing, tasting or handling instructions.

## Whispering Archive — 2026-10-13
References: [Computer Science Field Guide — Run length encoding](https://www.csfieldguide.org.nz/en/chapters/coding-compression/run-length-encoding/) and [Lossy vs Lossless](https://www.csfieldguide.org.nz/en/chapters/coding-compression/lossy-vs-lossless/), University of Canterbury educational project. RLE represents consecutive identical symbols using run counts; lossless reconstruction preserves every symbol and order. Our explicit symbol/count pairs differ from the source’s alternating binary-image counts.
Model: one raw rune costs one slot; a pair costs two slots, one rune and one count. Counts 1–9 fit one slot by definition. Headers, type tags, byte encodings and metadata are omitted equally from comparisons. These are teaching slots, not claims about actual Unicode bytes or file sizes. All target runs fit the count limit. A correctly decoded message is accepted for stage two; stage one additionally needs one pair per maximal run. Cost comparison includes smaller, equal and larger packed representations across six journeys. This is compression, not encryption, and provides no secrecy. Decorative tubes and the treasure book are story devices.

## Moonkeeper’s Observatory — 2026-10-14
Sources: [NASA Moon Phases](https://science.nasa.gov/moon/moon-phases/), [NASA Eclipses and the Moon](https://science.nasa.gov/moon/eclipses/), [NASA Top Moon Questions](https://science.nasa.gov/moon/top-moon-questions/).
Outside eclipses, sunlight illuminates half the Moon. Its orbit changes how much of that half faces Earth; ordinary phases are not Earth’s shadow. Waxing means the visible lit fraction grows, waning means it shrinks. The eight stops follow new, waxing crescent, first quarter, waxing gibbous, full, waning gibbous, last quarter, waning crescent. The orbit is viewed above Earth’s north pole with anticlockwise time and Sun fixed right. Earth-view diagrams use north up (waxing right-lit, waning left-lit); actual sky orientation can rotate with location/viewing direction. Fraction is (1−cos(angle))/2; a projected spherical terminator produces the pictured disk. Distances and sizes are not to scale, stops are schematic, and this is not a calendar or timing prediction. Eclipses are omitted: the real orbit is tilted, so alignment does not produce an eclipse at every new/full Moon. The decorative telescope, treasure and lunar seals are fictional. No real telescope use is required.

## Sky Crane — 2026-10-15
Sources: [OpenStax College Physics, Simple Machines](https://openstax.org/books/college-physics/pages/9-5-simple-machines) and [Georgia State University HyperPhysics, Simple Machines](https://www.hyperphysics.phy-astr.gsu.edu/hbase/Mechanics/lever.html).
A fixed pulley redirects tension without ideal force advantage. One movable pulley with two supporting vertical rope sections gives a force advantage of two; the additional fixed wheel only redirects the free end downward. At slow steady lifting, pull force = load weight / supporting sections and rope travel = lift height × supporting sections. Input force × travel equals load weight × rise in this lossless model. N measures force, not mass. The keeper supplies the calculated force only when within the displayed limit; an overloaded arrangement does not move. No acceleration, friction, rope stretch, rope/pulley weight or real crane safety calculations. Changing arrangement safely resets the pictured lift. The drawing and decorative ImageGen crane are not to scale or construction plans; numeric readings carry physical quantities. No real-world lifting is required. Stage one uses the fixed wheel; stage two repeats the same load/height with half the force limit, requiring two supporting sections and twice the rope travel. Stage three applies the same rule to a different load/height.

## Fossil Staircase — 2026-10-16
Objective: infer relative deposition order and an event interval in undisturbed sedimentary strata. Earlier deposits go below later deposits; the three adjacent-order clues uniquely constrain four sample cards. A marker after one deposit and before its immediate successor belongs at their boundary. All six three-column journeys have unique solutions, verified exhaustively over every permutation and marker location.
Sources checked 2026-10-16:
- USGS, [Geologic Time: Relative Time Scale](https://pubs.usgs.gov/gip/geotime/relative.html): uncontorted lower layers were deposited first; relative succession.
- USGS, [Powell Expedition—Geologic Time](https://www.usgs.gov/news/powell-expedition-geologic-time-then-and-now): superposition orders events but does not supply absolute ages.
Limits: four labelled samples are shuffled educational cards, not physically moving real strata. Shell/leaf/ripple/pebble illustrations identify samples, not an evolutionary or global stratigraphic sequence. No absolute ages can be inferred. No overturning, folding, faults, intrusions, unconformities or missing deposits. The treasure marker is an imaginary event in the story, not archaeological evidence coeval with ancient fossils. Decorative generated cavern art is not the scientific model. No real excavation is required.

## The Chance Compass — 2026-10-17
- Objective: distinguish theoretical probability from observed outcomes, compare chances, and construct bags meeting probability targets.
- Sources: [OpenStax terminology](https://openstax.org/books/introductory-statistics/pages/3-1-terminology) for equally likely outcomes and relative frequency; [OpenStax independent events](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events) for draws with replacement.
- Every individual gem has equal selection probability: uniform random index in the bag. Every draw replaces the gem; previous results never change the next probability. Shapes distinguish colours accessibly and do not affect selection. Pseudorandom sampling models an ideal mixed bag, not physical mixing. Long-run frequency tends toward theoretical probability; no claim of guaranteed counts or monotonic convergence. The compass is fictional.
- Reward requires three valid bag designs, ten observations per design, and correct next-draw comparisons; never a lucky outcome or a particular observed frequency.

## The Winter Lantern — 2026-10-18
Sources: [DOE Heat Flow](https://bsesc.energy.gov/energy-basics/heat-flow) supports heat moving from warmer to cooler surroundings; [DOE insulation guide](https://www.energy.gov/sites/default/files/2023-03/insulation_guide_0.pdf) explains resistance to heat flow and conduction/convection/radiation; [DOE insulation essentials](https://www.energy.gov/cmei/buildings/articles/energy-efficient-home-improvement-credit-insulation-and-air-sealing) relates resistance to insulation type and thickness.
Illustrative lumped exponential model: T(t)=ambient+(start−ambient)×exp(−t/(2+r×layers)), r=[0,2,4] for unwrapped, woven wrap and air-pocket wrap. These are invented teaching coefficients, not measured material properties or predictions of real lantern performance. Container/content heat capacity, geometry, ambient and starting temperature are fixed; no heating, phase changes, evaporation or variable airflow. Resistance increases with layers in this ideal model. Lantern light is story magic, not a heat source. All temperatures stay between start and ambient, cooling is monotonic and asymptotic. Paired experiments hold every non-investigated property constant. Stage three is explicitly a whole-jacket design comparison against no jacket. No physical hot-water experiment required.

## The Mirror Garden — 2026-10-19
Learning source: [Math is Fun — Reflection](https://www.mathsisfun.com/geometry/reflection.html), which explains equal perpendicular distances across a mirror line and preservation of size. [Math Open Reference — reflected point](https://www.mathopenref.com/reflectpoint.html) illustrates point reflection.
Exact grid transformations: (x,y)→(6−x,y), (x,6−y), or (y,x). Rows increase downward; these are respectively x=3, y=3 and y=x. Gem centres are points, not whole asymmetric icons. Source points all lie strictly on one side; clickable targets strictly on the other. A reflection is its own inverse, preserves pairwise Euclidean distances, and leaves points on its line fixed. The visual garden is decorative, not a light-ray or curved-mirror model. No scientific inference depends on generated artwork.

## The Star Post — 2026-10-20
Primary source: [IETF RFC 9293](https://www.rfc-editor.org/info/rfc9293/), §2.2, §3.4 and §3.10.7: TCP provides reliable ordered byte-stream service, uses sequence information to detect duplicate data, and retransmits lost data. The game simplifies this to four whole-packet IDs and single-symbol payloads. A numbered request button stands in for recovery; no ACK timing, byte ranges, checksums, flow/congestion control, connection handshake or real network is simulated. Not every protocol guarantees delivery. Duplicate means the same sequence number here, not merely equal symbols. All input comes from a trusted fixed scenario, with no damaged or conflicting copies. Story tubes are decorative.


## Atom Treasury (2026-10-21)
Source: OpenStax Chemistry 2e §4.1, https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations (checked 2026-10-21). Conservation requires equal atom counts for each element; coefficients change whole molecule quantities, not formulas. Models: 2 H2 + O2 → 2 H2O; N2 + 3 H2 → 2 NH3; H2 + Cl2 → 2 HCl. Fixed product count 2 or 4; no smallest-coefficient requirement. Diagrams are labelled atom inventories, not molecular geometry, scale, electron/bond or reaction-condition simulations. No claim reactions occur spontaneously or safely: all play uses virtual tiles, never physical materials. Artwork is decorative story imagery.


## Moonwing Archive: identification keys (2026-10-23)
Learning objective: use visible traits to navigate a two-choice identification key and verify the resulting identity. Source: [US National Park Service, Using Dichotomous Keys](https://www.nps.gov/teachers/classrooms/dichotomous-key.htm), consulted 2026-10-23. Its educational objective describes identification through observable traits and paired choices; the observation guidance distinguishes visible evidence from guessed behaviour.

Model: eight invented beetles exhaust the binary combinations of plain/rounded antenna tips, absent/four back spots, round/long body. A fixed identity maps to each feature triple. Question order varies but does not change the identification. Each selected branch halves the remaining group; wrong observations still reach a name, which must be checked against the visitor. The three-stage reward requires correct complete paths, not simply reaching any leaf.

Limits: simplified flat drawings and fantasy names are not real species diagnoses, anatomical measurements, or an evolutionary tree. A real key applies to a specified group/region and may need microscopic features, additional evidence or expert verification. No live animals are collected, handled or harmed. Story artwork is decorative, independent of the precise SVG observation drawings.


## Garden of Measures: area and perimeter (2026-10-24)
Source: [OpenStax Prealgebra 2e, 9.4 Use Properties of Rectangles, Triangles, and Trapezoids](https://openstax.org/books/prealgebra-2e/pages/9-4-use-properties-of-rectangles-triangles-and-trapezoids). Rectangle area is width times height in square units; perimeter is the sum of its four sides in length units. The independent test oracle counts unit squares and exposed unit edges, rather than reproducing the production formulas.

Six paired designs have equal area and different perimeters. The final challenge holds the first fence length fixed and asks for strictly greater area, without requiring a maximum. All variants are exhaustively solvable in the 1–8 integer side-length range. Rotated solutions are valid. This is an ideal flat grid: no fence thickness, paths, plant spacing, costs or real construction advice. Story scenery is decorative, not a scale plan.


## Magnet Ferry: magnetic poles (2026-10-25)
Sources: [US Energy Information Administration, Magnets and electricity](https://www.eia.gov/energyexplained/electricity/magnets-and-electricity.php) and [Institute of Physics, Interactions between magnets](https://spark.iop.org/interactions-between-magnets). Like poles repel and opposite poles attract. Each bar retains both poles when turned.

The qualitative model uses aligned bar magnets, fixed dock left, ferry constrained to horizontal translation without rotation. Closest facing ends determine attraction toward the dock versus repulsion away. The arrow and discrete displacement show direction only; no numerical force law, speed, range or energy prediction. Magnet geometry, strength, separation and water drag are omitted. Hidden-pole inference assumes the hidden object is a permanent bar magnet, not ordinary unmagnetised metal. Both its ends and colour labels are concealed until a correct final answer. Repeated identical observations cannot substitute for testing N and S. This fantasy ferry is not a real transport or perpetual-motion design.


## Star Map Vault — coordinates (2026-10-26)
Learning objective: interpret ordered pairs (x, y), distinguish reversed coordinates, and add horizontal/vertical displacement. X right, Y up, origin (0, 0), points on intersections. Source: [Maths Is Fun — Cartesian Coordinates](https://www.mathsisfun.com/data/cartesian-coordinates.html), checked 2026-10-26. The game restricts points to integer coordinates 0–5, while general coordinates can be negative or fractional. No real astronomical coordinate system or scale is represented; artwork is decorative. All six final destinations remain in bounds.


## Cloud Cargo Vault — stacks (2026-10-27)
Learning objective: reason about a stack, where push adds at the top and pop removes the latest item. Source: [NIST Dictionary of Algorithms and Data Structures — stack](https://xlinux.nist.gov/dads/HTML/stack.html), checked 2026-10-27. For this puzzle, all items are loaded before unloading, reversing the input order. General stacks can interleave pushes and pops; the batch phase rule is not a universal stack property. Three/four labelled crates are a bounded data model. Fantasy cargo artwork is not an engineering or safety design.


## Colour Spring — concentration and dilution
Sources: [OpenStax Chemistry 2e §3.3](https://openstax.org/books/chemistry-2e/pages/3-3-molarity), [RMIT concentration and dilution](https://learninglab.rmit.edu.au/chemistry/solutions-and-concentrations/concentration-and-dilution/).
Concentration compares dissolved amount with final solution volume. Adding solvent without losing solute increases volume and lowers concentration. Scaling both amount and volume equally preserves concentration. The game uses fictional colour units per cup, not molarity units. Everything dissolves and mixes uniformly, with no reaction or saturation limit. The blue shading is an illustrative monotonic guide, not calibrated optics. Outside the fixed-solute dilution challenge, sliders prepare a new ideal mixture: reducing volume does not simulate pouring out a real solution. No real chemicals, tasting or handling are requested. All three stages use exact integer cross multiplication; displayed decimals are rounded.


## Echo Cavern — echoes and distance
Sources: [The Physics Classroom: speed of sound](https://www.physicsclassroom.com/class/sound/lesson-2/the-speed-of-sound), [reflected sound animation](https://www.physicsclassroom.com/mmedia/waves/er), [echo-based speed measurement research](https://arxiv.org/abs/1102.2664).
An echo is reflected sound; a stationary listener colocated with the source measures the outward and return journey. Thus t=2d/v and d=vt/2. This game fixes an approximate speed of sound in air at 340 m/s, with exact teaching steps of 17 m and 0.1 seconds. Real speed varies with temperature and medium. We omit multiple reflections, absorption, diffraction and measurement noise. The illustration’s lake is decorative; the sound model is in air, not underwater. The pulse is a slowed visual marker, not a sound particle or stopwatch; no audio or real shouting/cave exploration is required. Resonance is the fictional sigil name, not the physical concept taught.


## Butterfly Conservatory — life cycles (2026-10-30)
Sources: [Florida Museum: Butterfly Life Cycle](https://www.floridamuseum.ufl.edu/educators/resource/butterfly-life-cycle/) and [Smithsonian: Butterflies and Beyond](https://naturalhistory.si.edu/education/teaching-resources/life-science/butterflies-and-beyond).
Complete metamorphosis has egg, larva (caterpillar), pupa (chrysalis), and adult stages. After mating, adult females lay eggs for a new generation; an adult does not become an egg. The pupa is a living developmental stage. Generic diagrams are not to scale and do not depict a particular species, durations, or every larval instar. The garden artwork is decorative. All activities are virtual; no wildlife collection or handling is needed.


## Ramp Treasury — inclined planes (2026-10-31)
Sources: [Georgia State University HyperPhysics: Inclined Plane](https://www.hyperphysics.phy-astr.gsu.edu/hbase/Mechanics/incline.html), [Government of Northwest Territories: Basic Machines](https://www.ece.gov.nt.ca/sites/ece/files/resources/asm_-_science_module_1.pdf).
For steady motion with a pull parallel to a frictionless ramp, force × sloping length = weight × height. Height is 1 m and weight 120 N in this model. A longer ramp reduces required force while increasing travel; ideal work remains 120 J. Real friction and acceleration are omitted. Weight is force, not mass. The shortest qualifying integer length minimizes ramp material within this simplified challenge, not every engineering cost. All experiments are virtual; no heavy-object handling required.


## Gem Caravans — common factors (2026-11-01)
Reference: [OpenStax Prealgebra 2e: Greatest Common Factor](https://openstax.org/books/prealgebra-2e/pages/10-6-introduction-to-factoring-polynomials). A common factor divides both totals exactly; the greatest common factor gives the most identical whole-gem packs. For each colour, packed count plus remainder equals its original inventory. Unlike colours need not have equal totals or equal per-pack counts. Physical sizes, box capacity and transport economics are omitted. All puzzle GCFs are within the 1–12 control range.


## Twin Lantern Vault — XOR (2026-11-02)
- Learning objective: compare paired bits and discover that different inputs produce 1, matching inputs produce 0; use an XOR mask to match three four-bit targets.
- Source: [MDN, Bitwise XOR](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR), consulted 2026-11-02. Its truth table and per-position definition support the implementation. Values are restricted to 0–15, so JavaScript's 32-bit conversion has no effect on this four-bit model.
- Limits: ideal data bits represented as lamps, not light addition, electrical wiring, or secure encryption. Decorative artwork has no diagrammatic meaning. No real electricity experiments required.
- Validation: independent per-bit inequality oracle for all 256 input/mask pairs and 576 puzzle outcomes; involution; both languages; all-stage reward gate; invalid controls; non-repeating replay/reset; persistence; failed saves and recovery.


## Inkkeeper’s Archive — chromatography (2026-11-03)
- Learning objective: use separated spots and known standards to identify components of a model mixture under the same conditions.
- Sources consulted 2026-11-03: [Royal Society of Chemistry, Paper chromatography practical resources](https://edu.rsc.org/practical/paper-chromatography-practical-videos-14-16-years/4018537.article) and [RSC chromatography teaching notes](https://edu.rsc.org/download?ac=13852). These support separation during solvent movement and differing distribution between mobile and stationary phases.
- Simplifications: three fictional, nonreacting dyes; fixed solvent/paper; ideal fully resolved spots; no quantitative concentration, reaction, timing, or solvent choice. Distances 2/5/8 cm with a 10 cm front are invented teaching data, not measured properties of real red/yellow/blue dyes. Symbols label dyes for accessibility, not physical shapes. Real substances can co-migrate; a matching spot alone is not conclusive identification. The art is decorative. No handling instructions or actual chemicals required.
- Verification: 288 selection outcomes across six journeys and two languages; independent ingredient-set oracle; SVG spot positions/counts; bounds; all-three reward gate; failed-save recovery; persistent non-repeating replay/reset.


## Dawn Observatory — 2026-11-04
Mission/variant `dawn` (six saved journeys), sigil `daybreak` / Daybreak / 破曉. Rotate Earth with a slider or forward-turn button to match three observations of sunrise, noon, sunset or midnight. View from above the North Pole, Sun on the right, anticlockwise rotation, observer on the equator. Require all three observations. Preserve bilingual hidden clues and completion discovery, saved non-repeating replay/reset, unknown sigils and honest save recovery. Fixed sunlight, no tilt, atmosphere, seasons or orbital motion; not to scale. Positions represent local solar phases, not time-zone clock readings.

Sources: [ESO: What causes day and night?](https://supernova.eso.org/exhibition/0203/?lang=en), [NASA Earth facts](https://science.nasa.gov/earth/facts/), [LPI SkyTellers: Day and Night](https://www.lpi.usra.edu/education/skytellers/day_night/). Earth rotation brings locations into and out of sunlight. The eight-step model is a discrete teaching diagram, not ephemeris software; it omits twilight/refraction and does not prescribe sunrise clock times. Decorative globe artwork is not the scientific diagram. Tests independently check cardinal marker coordinates and all candidate answers in six journeys in both languages.


## The Walled Garden / 圍牆花園 — 2026-11-05
Six saved journeys of three rectangular planting beds. A fixed number of unit fence pieces encloses a changing number of unit squares. Both orientations of a correct rectangle earn credit. The third bed uses the largest area for its fence length. Award Moonflower / 月華 only after all three beds. Model assumes whole positive side lengths, negligible wall thickness and one seed per unit square.


## The Lantern Ferry / 燈火渡輪 — 2026-11-06
Mission/variant queue (six saved journeys); unique Boarding / 登船 sigil, boarding. Join at the back and board from the front. Arrivals and departures may interleave, and boarded travellers cannot join again. Three exact ticket sequences earn the sigil. Undo removes the latest waiting arrival as an explicitly documented puzzle-editing aid, not a queue operation. One FIFO line, no priority system or physical capacity simulation. Preserve bilingual hints, discovery overlay, saved replay/reset, unknown sigils and save-failure recovery.

Source: [NIST Dictionary of Algorithms and Data Structures: queue](https://xlinux.nist.gov/dads/HTML/queue.html). Enqueue appends at the tail; dequeue removes the earliest item at the head. This mission models that data ordering with symbolic travellers.


## The Springkeeper’s Gate / 彈簧守護者之門 — 2026-11-07
Mission/variant `springs` (six saved journeys); unique `elastic` / Elastic / 彈力 sigil. Adjust pulling force from 0 to 12 N to align three spring tips with target extensions. Stages use stiffnesses 1, 2 and 3 N/cm; extension equals force divided by stiffness. Extension means extra length, not total spring length. Model shows static equilibrium within the proportional range, with no oscillation, friction or permanent deformation. Require three successful alignments before awarding. Preserve bilingual hidden clues and discovery, saved non-repeating replay/reset, unknown sigils and honest save recovery.

Sources: [OpenStax: Elasticity, stress and strain](https://openstax.org/books/college-physics-ap-courses-2e/pages/5-3-elasticity-stress-and-strain), [OpenStax: Physical applications](https://openstax.org/books/calculus-volume-2/pages/2-5-physical-applications). The displayed positive pulling-force magnitude balances the opposite restoring force. k = 1–3 N/cm corresponds to 100–300 N/m. Real springs can leave their proportional range before their elastic limit. This virtual mechanism is not a construction guide.

## Prime Gem Archive — 2026-11-08
Primary learning objective: distinguish primes, composites and 1 through positive whole-number factors. A filled r×c rectangle with r,c>1 demonstrates a nontrivial factor pair. Testing all intermediate row counts is exhaustive for these small numbers, though inefficient for large numbers. 1 is neither prime nor composite; 2 is prime; odd numbers such as 9 can be composite. Dashed cells represent empty spaces, not added gemstones. The diagrams count objects, not physical dimensions.
Source: [Math Is Fun: Prime and composite numbers](https://www.mathsisfun.com/prime-composite-number.html), including rectangular arrays, factor definitions and the 1–14 classification table (checked 2026-11-08).

## Pea Keeper’s Conservatory — 2026-11-09
One explicit objective: combine one allele from each parent in a single-gene inheritance model. Parent alleles segregate equally; independent gamete combinations produce four equiprobable boxes, including repeated genotypes. PP/Pp are purple and pp white. Dominance does not imply superiority, frequency or disappearance of the recessive allele. The resulting proportions are probabilities, not guaranteed outcomes for four plants. Many traits involve multiple genes and environmental effects; flower icons are symbolic, not botanical identification images.
Sources checked 2026-11-09: [NHGRI: Mendelian inheritance](https://www.genome.gov/genetics-glossary/Mendelian-Inheritance), [Smithsonian: DNA and evolution](https://humanorigins.si.edu/dna-and-evolution), [OpenStax: Laws of inheritance](https://openstax.org/books/concepts-biology/pages/8-2-laws-of-inheritance).

## Indicator Lantern Lab — 2026-11-10
Objective: use pH readings to classify aqueous samples as acidic, neutral or alkaline at 25 °C. Values are fixed ideal readings, without measurement uncertainty, mixing or reaction simulation. The logarithmic scale means one pH unit corresponds to a tenfold change in hydrogen-ion activity. Neutral pH depends on temperature; this model fixes 25 °C. Colour fills identify categories only, not any actual indicator’s transition range. A neutral reading alone never establishes whether a liquid is safe to drink or touch. Samples are fictional; this is not a home experiment.
Sources checked 2026-11-10: [USGS: pH and Water](https://www.usgs.gov/water-science-school/science/ph-and-water), [EPA: pH](https://www.epa.gov/caddis/ph), [NIST: Measuring ocean pH](https://www.nist.gov/how-do-you-measure-it/how-do-you-measure-acidity-ph-ocean).

## The Harbour Bell Tower / 海港雙鐘樓 — 2026-11-11
Both bells chime at minute zero. Move the clock through whole minutes and find the first later shared chime in each of three locks. Only the smallest positive common multiple opens a lock. Six saved journeys use stable mission ID `bells` and award `unison` / 齊鳴 once. The latest five positive chimes for each bell remain visible in the log.
The model assumes simultaneous starts and constant whole-minute periods. The harbour setting supplies the story. [OpenStax, Prealgebra 2e, §2.5](https://openstax.org/books/prealgebra-2e/pages/2-5-prime-factorization-and-the-least-common-multiple) describes finding the least common multiple by listing multiples.

## The Pixelwright’s Workshop / 像素工坊 — 2026-11-12
Decode a three-row plan, repair two flipped tiles and encode a reference mosaic. All nine positions must match at each stage to earn Pixelweave / 織像. Six saved journeys use mission ID `pixels` and sigil ID `pixelweave`.
The model fixes width, height, reading order and a two-colour palette. Nine bits describe pixel values alone. File formats may also store dimensions, palette and other metadata. [University of Canterbury Computer Science Field Guide, binary bitmap example](https://www.csfieldguide.org.nz/en/chapters/coding-compression/run-length-encoding/).

## Mountain Map Room
Equal intervals on each schematic strip represent equal ground distances. The mountain panorama is decorative. The model omits slope and does not predict hiking time. Source: [USGS, Finding Your Way With Map and Compass](https://www.usgs.gov/educational-resources/finding-your-way-map-and-compass).

## Tidekeeper’s Archive
Fictional gauge readings above the same local zero, in centimetres. With an odd sample size the median is the middle ordered observation, retaining duplicates. Even samples require averaging the two central observations and are outside this puzzle. This is a statistics exercise, not a tide forecast. [NIST, Measures of Location](https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm).

## Sandstone Vault
Adjust contact area under fixed loads to match three average pressures. P = F/A, uniform normal loading and negligible base weight. Six saved journeys, unique Footing / 穩基 sigil. Sand depth is not simulated. Complete all three seals for the reward. [OpenStax, Pressure](https://openstax.org/books/college-physics-2e/pages/11-3-pressure).

## Helix Library
Complete three aligned complementary strands using A–T and C–G pairs. Six saved journeys, unique Blueprint / 藍圖 sigil. The flattened ladder is a base-pair diagram, not a directional sequence notation or a replication simulation. Decorative colours and helix artwork are not molecular geometry. [NHGRI, Base Pair](https://www.genome.gov/genetics-glossary/Base-Pair).


## The Molecule Cabinet — 2026-11-17
Source: [OpenStax Chemistry 2e §1.2](https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter), accessed 2026-11-17. Elements contain one atom type; compounds chemically combine elements; mixtures contain multiple substances. Samples use H₂, O₂, H₂O and CO₂. Pure molecular samples repeat identical molecules; mixtures contain distinct substances. This limited molecular set does not cover ionic solids, allotropes or all forms of matter. Colours, spacing, bond thickness and flat arrangement are symbolic, not geometry or bond-order claims. No reactions or real chemical handling. Decorative cabinet models are not evidence; only labelled gameplay particles determine answers.


## Turning Mosaic Hall — 2026-11-18
Source: [Math Is Fun: Rotation](https://www.mathsisfun.com/geometry/rotation.html), accessed 2026-11-18. Rotation preserves shape, size and point distances from its centre. The 3×3 grid uses exact 90°, 180° and 270° clockwise permutations; 270° clockwise equals 90° anticlockwise. Centre is fixed. No reflection, scaling, physical gear simulation or continuous-angle rounding. Stone colours/symbols encode occupancy; decorative artwork is not a puzzle solution.


## Lantern Clock Chamber — 2026-11-19
Source: [OpenStax University Physics §15.4](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums), accessed 2026-11-19. Small-angle ideal simple pendulum: T = 2π√(L/g), g = 9.81 m/s². L is pivot to bob centre. Fixed small release angle (illustrated ±10°), massless inextensible cord, point bob, no friction/damping. Uses the small-angle approximation, not the exact finite-amplitude solution. Timings are computed model readings rounded to 0.1 s, not measured browser elapsed time. Animation illustrates one complete cycle; CSS easing approximates sinusoidal motion. Reduced-motion mode retains the measurement wait and text but omits movement. No real swinging equipment required. Decorative clock mechanisms do not determine the result.


## Carry Lantern Vault — 2026-11-20
Source: [Cornell CS 3410: Numbers, Addition](https://www.cs.cornell.edu/courses/cs3410/2025fa/notes/numbers.html), accessed 2026-11-20. Each column adds two bits and the incoming carry. Sum bit is the remainder on division by two; carry is the quotient, sent one column left. Inputs are unsigned 1–7 and the four-bit result always fits, so signed arithmetic, overflow and circuit timing are outside this model. Carry boxes show incoming bits aligned above their destination columns; the rightmost carry is fixed at zero. Lantern art is decorative, not a circuit design.


## Rainpath Valley — 2026-11-21
Primary objective: infer downhill routes from land elevations. Source: [USGS Rivers, Streams and Creeks](https://www.usgs.gov/water-science-school/science/rivers-streams-and-creeks), consulted 2026-11-21: gravity drives surface runoff downhill; rainfall can also infiltrate. Model: a chosen path on a 3×3 height grid, strictly lower orthogonal neighbours only; no flow rates, infiltration, erosion, accumulation/overtopping or diagonal flow. A low dead end cannot be escaped in this simplified model. Undo edits a plan, not physical uphill flow. Goal is reach cell 8 on three maps. Artwork is decorative and not a terrain measurement.


## Atomkeeper’s Forge — 2026-11-22
Sources consulted: [ACS: What is a Chemical Reaction?](https://www.acs.org/middleschoolchemistry/lessonplans/chapter6/lesson1.html) and [OpenStax: Writing and Balancing Chemical Equations](https://openstax.org/books/chemistry-atoms-first-2e/pages/7-1-writing-and-balancing-chemical-equations). Atoms of each element are conserved; coefficients change quantities without changing molecular formulas. Require positive whole coefficients and gcd 1. Six equations: 2H2+O2→2H2O; H2+Cl2→2HCl; N2+3H2→2NH3; 2CO+O2→2CO2; 2H2O→2H2+O2; 2H2O2→2H2O+O2. These symbolic bookkeeping examples omit state, energy, rates, mechanisms, catalysts and equilibrium. They are not instructions to mix chemicals or assertions of spontaneous completion. Bead groups show inventories, not true geometry, size or colour. Large coefficients count molecules; each displayed group depicts ONE molecule, labelled in both languages. Three correct minimal ratios required for reward.


## Star-Sail Loft — 2026-11-23
Primary source: [Open University: The angles of a triangle](https://www.open.edu/openlearn/science-maths-technology/mathematics-statistics/geometry/content-section-2.8), consulted 2026-11-23. Interior angles of a planar triangle sum to 180°. Given A and B, C=180−A−B. Six positive angle triples, each reachable in 5-degree increments. The display uses sine-law geometry with uniform scaling; labels identify vertices and known values. Separate gauge represents the proposal only. Ideal flat triangles, not curved sails, cloth mechanics, navigation or spherical geometry. Artwork is decorative.


## Mistglass Conservatory — 2026-11-24
Source: [OpenStax Biology 2e, Passive Transport](https://openstax.org/books/biology-2e/pages/5-2-passive-transport), consulted 2026-11-24. Diffusion has average net movement down a concentration gradient; random motion continues at dynamic equilibrium. Equal chamber volumes let counts represent relative concentration. Teaching step transfers exactly 1/4 of each initial count simultaneously: L′=3L/4+R/4, R′=3R/4+L/4. Counts chosen divisible by four. Total conserved; imbalance halves; both directions remain positive even at equilibrium. This deterministic average-flow illustration is explicitly labelled on the initial screen, not a claim about exact random crossings. No temperature, collision paths, osmotic water movement, selective membrane or real-time diffusion rate. Three observed and correctly classified trials earn reward. Artwork is decorative.


## Clockwork Assembly Dock — 2026-11-25
Sources: [Princeton Algorithms: Topological](https://algs4.cs.princeton.edu/code/javadoc/edu/princeton/cs/algs4/Topological.html) and [Cornell: Graph Representations and Traversals](https://www.cs.cornell.edu/courses/cs3110/2009sp/lectures/lec22.html), consulted 2026-11-25. A topological ordering puts each source before its destination for every directed edge; DAGs may have multiple valid orders. Game uses declared fictional rune dependencies, not boat-engineering instructions. Three DAG shapes with six label permutations; no durations, concurrency or cycles in playable puzzles. Validity checks all edges and unique full task coverage. The last two plans deliberately admit alternative orders.


## Starwind Courier — 2026-11-26
Objective: use total distance divided by total elapsed time to determine average speed, including stops and unequal-duration segments. The steady-speed comparison covers `speed × total time`; a match gives the recorded average. Accept exact integer speeds and require three records. Each of six journeys has one moving segment, two moving segments of 10 s and 20 s, then 10 s of travel plus 10 s waiting. Unequal-duration segments must not be averaged with equal weights.

Source: [OpenStax Physics §2.2, Speed and Velocity](https://openstax.org/books/physics/pages/2-2-speed-and-velocity), accessed 2026-11-26: average versus instantaneous speed, distance/time relation, units and unequal-duration averaging. Waiting contributes elapsed time with zero added distance. Records are fictional exact measurements; no wind, acceleration, propulsion or fuel model. The artwork is decorative, and the labelled distance bars are not flight paths or a real-time simulation. Average speed is a scalar; no velocity/direction claim is made. Model notes appear in the bilingual completion discovery.


## Pearlkeeper’s Treasury — 2026-11-27
Learning objective: arithmetic mean as a conserved total divided into equal shares. A one-pearl transfer preserves total count; success requires all bowls equal and the original total retained. Each journey includes three, four and five bowls, all with integer means. Empty bowls are values of zero, not missing data. The lesson notes that other means can be fractional or absent from the original data. Pearl size is irrelevant; illustrations are decorative, labelled dots are counting tokens.
Source: [OpenStax Contemporary Mathematics §8.3](https://openstax.org/books/contemporary-mathematics/pages/8-3-mean-median-and-mode), accessed 2026-11-27: mean is sum of values divided by number of values. No claim is made that means always describe a typical member or equal the median.

## Isotope Lantern Archive — 2026-11-28
Objective: distinguish different isotopes of one element from identical isotope records and equal-mass-number nuclei of different elements. Acceptance requires equal proton counts and unequal neutron counts. All three reference records must be paired correctly. Six journeys cover carbon, nitrogen and oxygen references; distractors may also use fluorine. The cards count nuclei only, omitting electrons, geometry, stability, abundance and decay. No real materials or laboratory procedures. Mass number is an integer nucleon count, not exact atomic mass. Decorative lantern colours have no physical meaning.
Source: [US Department of Energy, DOE Explains Isotopes](https://www.energy.gov/science/doe-explainsisotopes), accessed 2026-11-28: same element/proton count and different neutron counts. Mass-number terminology: [National Isotope Development Center, Isotope Basics](https://isotopes.gov/isotope-basics).

## Hydraulic Gatehouse — 2026-11-29
Source: [OpenStax College Physics §11.5, Pascal’s Principle](https://openstax.org/books/college-physics/pages/11-5-pascals-principle), accessed 2026-11-29. Fout/Aout = Fin/Ain and Ain × din = Aout × dout, so ideal input and output work agree. Input stroke is 12 cm; displayed output travel is rounded to 0.1 cm while internal calculations remain unrounded. Area units cancel in ratios. Force is in N, not mass units. Face-circle radii are proportional to the square root of area.
The enclosed incompressible-liquid model ignores friction, piston weight, leaks, compressibility and height-induced pressure differences. Exact force matching is a calibration/balance goal, not a simulation of acceleration or proof a real gate will lift. Artwork is decorative, not construction guidance. Require all three gates; larger-than-target force does not pass the calibration.

## The Twin Garden Ledger / 雙園名冊 — 2026-11-30
Learning model: sets contain unique members; order is irrelevant. Intersection requires membership in both sets; union uses inclusive OR; A minus B retains A members absent from B. Reversing difference may change the answer. Three exact selections teach the operations with six fictional plant names. Garden membership is invented data, not a habitat or classification claim; generated scenery is decorative. No living specimens or physical experiment needed.

Source checked 2026-11-30: [OpenStax, Contemporary Mathematics §1.4 Set Operations with Two Sets](https://openstax.org/books/contemporary-mathematics/pages/1-4-set-operations-with-two-sets), including its Tech Check discussion of difference. Tests compare every selection with independent bitwise set operations.

## Starlight Archive — 2026-12-01
A spectrum separates light by wavelength. A gas can emit bright lines or absorb light at corresponding wavelengths; comparing line positions helps identify materials in distant objects. Sources checked 2026-12-01:
- [NASA, Absorption and Emission Spectra of Various Elements](https://science.nasa.gov/asset/webb/absorption-and-emission-spectra-of-various-elements/).
- [NASA, How Absorption and Emission Spectra Work](https://science.nasa.gov/mission/webb/science-overview/science-explainers/spectroscopy-101-how-absorption-and-emission-spectra-work/).

Model limits: eight invented ordered positions, no physical wavelength units or named elements. Each observation is an independent fictional single-gas record, not a changing real element. Ignore mixtures, temperature-dependent line strengths, Doppler shifts, broadening and noise. Uniform colored bins are a schematic, not a calibrated continuous spectrum. Numbered and textual line lists make color unnecessary. Require exact equality within this simplified model; real astronomical identification requires more evidence. Decorative telescope/prism artwork is not an optical apparatus diagram. No real equipment, gases or chemicals required.

## Membrane Fountain — 2026-12-02
Source checked 2026-12-02: [OpenStax Biology 2e §5.2, Passive Transport](https://openstax.org/books/biology-2e/pages/5-2-passive-transport). Water crosses a selectively permeable membrane; with equal initial pressure, a dilute solution with more impermeant solute has initial net water movement toward it. Equal concentrations at equal pressure imply no net transfer, while water continues crossing both ways.

Model: same solute, temperature, pressure and starting solution volume. Diamond counts are schematic dissolved particles, so larger counts mean higher starting concentration; water molecules are omitted. Only water crosses. Three separate initial conditions cover each direction and balance. No claim that all water travels one way; no rate or final-level calculation. Later hydrostatic pressure can oppose osmosis; mixed/permeating solutes and actual cell mechanics are excluded. Decorative fountain is fantasy, not an apparatus diagram. Virtual only, no living specimens or chemicals required.

## Mosaic Courtyard — 2026-12-03
Source checked 2026-12-03: [OpenStax Prealgebra 2e §9.4, Properties of Rectangles](https://openstax.org/books/prealgebra-2e/pages/9-4-use-properties-of-rectangles-triangles-and-trapezoids). Rectangle area is width times height in square units; perimeter is the sum of four side lengths in length units. Equal area need not imply equal perimeter. The completion example compares 2 × 6 and 3 × 4 rectangles: each has area 12, with perimeters 16 and 14.

Model: integer side lengths 1–9, complete unit squares without gaps or grout, zero-thickness outside boundary. Rotation preserves both measurements. The game does not model physical border-stone count, corner overlap or construction tolerances. Decorative artwork is not measurement data. Acceptance tested against independently enumerated tiles and exposed unit edges.

## Amber Cargo Vault — 2026-12-04
Source checked 2026-12-04: [OpenStax Chemistry §1.4, Measurements](https://openstax.org/books/chemistry/pages/1-4-measurements). Density is mass divided by volume; grams per cubic centimetre is g/cm³. Scaling mass and volume by the same factor preserves density. Comparing mass alone is insufficient.

The cargo records are fictional exact measurements at fixed conditions, not properties assigned to pictured minerals. Volumes are sample volumes, not vessel capacities. We compare average density without modelling temperature effects, porosity, measurement uncertainty, buoyancy or material identification. Equal density alone does not prove that two samples are the same material. Illustration is decorative and no physical experiment is required. The completion example 6 g / 2 cm³ = 12 g / 4 cm³ = 3 g/cm³ is labelled as an example.

## Ion Lantern Chamber — 2026-12-05
Sources checked 2026-12-05: [OpenStax Chemistry, Ionic Bonding](https://openstax.org/books/chemistry/pages/7-1-ionic-bonding) and [Chemistry: Atoms First 2e, Atomic Structure and Symbolism](https://openstax.org/books/chemistry-atoms-first-2e/pages/2-3-atomic-structure-and-symbolism). Proton and electron charges are +e and −e. Charge/e equals proton count minus electron count. Equal counts give a neutral atom; fewer electrons give a positive ion, more electrons a negative ion. Changing electrons preserves elemental identity.

A charge bookkeeping model only: fixed protons, omitted uncharged neutrons, no electron shells, geometry, energy, stability or transfer partner. Slider settings are not claims that every represented ion is stable or easily produced. Tokens are separate signed counters, not particle locations. Lantern light and treasure are story magic, not a physical result of the model. Entirely virtual; no chemicals or equipment required.

## Twelve-Gate Observatory — modular arithmetic (2026-12-06)
Objective: find the remainder of start + steps modulo 12 through clockwise ring movement. Gates are numbered 0–11; a step advances to the next gate, with 11 followed by 0. The starting gate is not itself a step. Any complete group of 12 steps preserves the destination. Only nonnegative whole steps are used; no backwards routes, elapsed real time, astronomy or gear dynamics are modelled. Art is decorative story scenery. All three routes must be correct for `returnstar`.

Source checked: [Mathematics LibreTexts, A Spiral Workbook for Discrete Mathematics, 5.7 Modular Arithmetic](https://math.libretexts.org/Bookshelves/Combinatorics_and_Discrete_Mathematics/A_Spiral_Workbook_for_Discrete_Mathematics_%28Kwong%29/05%3A_Basic_Number_Theory/5.07%3A_Modular_Arithmetic). It explains fixed repeating results and remainders through clock examples. Our interface deliberately uses 0 instead of a clock’s 12. Tests independently walk each step instead of using the implementation’s remainder formula.

## Sunstone Engine Hall — efficiency (2026-12-07)
Objective: distinguish energy amounts from the fraction transferred as useful work. Efficiency = useful work / total input energy; percentage efficiency multiplies this fraction by 100. All energy records are fictional, exact and measured in joules over complete operating cycles with no net change in stored energy. Input = useful work + other transfers, which may include heat and sound. Energy is conserved; “other” does not mean destroyed. The bar normalizes each engine’s input to the same width and represents fractions, not absolute energy or power. No timing, cost, temperature limits or real engine design is modelled. Fantasy crystal machinery is not a construction plan. All three unique maximum-efficiency choices earn `sunwork`.

Source checked: [OpenStax College Physics, 7.6 Conservation of Energy](https://openstax.org/books/college-physics/pages/7-6-conservation-of-energy), efficiency definition and discussion of energy converted into other forms. Tests independently compare numeric quotients; gameplay uses cross-products. Final-trial distractors deliberately show why the largest useful output alone is insufficient.

## Starlight Booking Desk — intervals (2026-12-08)
Objective: find a feasible insertion of one fixed-length interval among existing bookings for one resource. Intervals use [start,end), so touching endpoints do not overlap. Required condition: proposed end ≤ existing start OR proposed start ≥ existing end, for every existing booking, with proposed interval contained in [0,12). Integer time units, zero setup time and no preemption. The end at 12 is accepted. Timeline cells cover intervals between marks. This game does not optimize the number of bookings or model real astronomical observations. Every valid start is accepted; all three nights earn `starappointment`.

Sources checked: [University at Buffalo CSE331, Notation for Scheduling Problems](https://cse.buffalo.edu/~atri/cse331/support/notation/scheduling.html), half-open integer interval convention; [Princeton, Interval Scheduling](https://www.cs.princeton.edu/~wayne/kleinberg-tardos/pearson/04GreedyAlgorithms-2x2.pdf), compatibility as nonoverlap. Our task isolates feasibility and does not claim to teach the greedy maximum-subset algorithm. Tests enumerate occupied unit slots independently of the interval inequalities.

## Moonfern Survey — quadrat sampling (2026-12-09)
Objective: estimate plant population as sampled count / sampled area × whole habitat area. Four non-overlapping quadrats each cover 1 m², including empty quadrats. One leaf token represents one individual of an invented stationary plant type. The four counts are fabricated rather than randomly sampled from a simulated population; representative coverage is assumed. No actual total or confidence interval is modelled. Exact arithmetic on the records yields an estimate, not a guaranteed census. Real surveys need appropriate placement (often random) and sufficient samples; patchiness, boundary conventions and species identification affect results. No real organism handling is requested. All three correct calculated estimates earn `fieldwisdom`.

Sources checked: [Tasmania Department of Natural Resources and Environment, A Technical Manual for Vegetation Monitoring](https://nre.tas.gov.au/documents/manual_screen.pdf), population-size estimation and uncertainty, printed pages 59 and 73; [Field Studies Council, Using Quadrats](https://www.field-studies-council.org/resources/16-18-biology/fieldwork-%20techniques/vegetation-sampling/using-quadrats/), known-area vegetation sampling. Tests compare proposed total × sampled area with enumerated plant tokens × garden area, independently of the mean-based implementation.


## Cloudglass Chamber — 2026-12-10
Primary objective: discover the inverse relation between absolute pressure and volume for a fixed amount of ideal gas at constant temperature (Boyle’s law). Require all three target pressure matches, using exact pV equality. Reference volume is 6 L; reference pressure is 20 + 10v kPa for variant v=0…5. Target volumes are 3, 10 and 4 L; target pressures follow from the reference product. Current readings round to 0.1 kPa only for display. The changing rectangle represents constant-cross-section gas volume below a piston; six dots are symbolic, not an actual count, spatial distribution or molecular motion simulation.

Source checked 2026-12-10: [NASA Glenn — Boyle’s Law](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/boyles-law/). Supports fixed-temperature, fixed-amount ideal-gas pV invariance and compression/expansion comparisons. All pressures are absolute, relative to vacuum, not gauge pressure. The amount and temperature stay fixed within a chamber; different journeys may represent different gas amounts. Equilibrium states with heat exchange are shown, not rapid compression. Omit friction, atmospheric force balance, motion, thermal timing and non-ideal gas behaviour. This is a child-safe virtual puzzle, not instructions for real pressure apparatus. Artwork is decorative; treasure magic is separate from the scientific model.


## Frostwatch Ledger — 2026-12-11
Primary objective: find a dataset’s range by subtracting its minimum from its maximum. Three records progress through positive readings, readings spanning zero and one high outlier. Sorting is a reversible display aid and does not change the data. Repetition of existing values and uniform translation leave range unchanged. The third record includes a repeated middle value; it still counts as a reading but does not alter the extremes.

Source checked 2026-12-11: [BBC Skillswise — Calculating the range](https://teach.files.bbci.co.uk/skillswise/ma38aver-l1-f-range.pdf), including its temperature examples. Fictional whole-degree Celsius readings isolate arithmetic; no measurement error, continuous weather evolution or real daily maximum/minimum is inferred. The range concerns exactly the five listed readings. It is not an average, forecast or evidence of climate change. A distant extreme can greatly change the range, so it cannot describe every feature of a distribution. Temperature differences are expressed in °C. Decorative thermometers are not calibrated data sources.


## Starthread Relay — 2026-12-12
Objective: identify differing positions in equal-length binary strings and interpret the count as Hamming distance. For binary strings it is the minimum number of single-bit flips transforming one string into the other. Every differing bit must change, and changing each once achieves the target. This is not subtraction of binary numerical values. Identical strings have zero distance; fully opposite n-bit strings have distance n. Require every correct position and no extra positions across three message pairs.

Source checked 2026-12-12: [NIST Dataplot — Hamming Distance](https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/hammdist.htm). The game uses the count, not a normalized fraction. Both full messages are visible. It does not infer the intended message from distance alone, implement an error-correcting code, or promise secure transmission. No insertions, deletions, shifts, real signal physics or transmission probability model. Lantern artwork is decorative; labelled HTML bits are the data.


## Rainkeeper’s Cistern — 2026-12-13
Objective: conserve water across a defined cistern boundary over a specified period. Final storage equals starting storage plus inflow minus evaporation minus planned release. Each stage is an independent record, not the next day of one continuous simulation. All amounts are litres of liquid water or equivalent liquid-water volumes; evaporation moves water into the atmosphere rather than destroying it. Fixed-density accounting is assumed. The diagram is a constant-section 60 L volume model; its geometry is not the decorative cistern. All 31 release choices in each record keep final volume between 0 and 60 L.

Sources checked 2026-12-13: [USGS — Water-budget methods](https://www.usgs.gov/publications/water-budget-methods) defines accounting for water movement and storage change; [USGS — Water Budgets: Foundations for Effective Water-Resources and Environmental Management](https://pubs.usgs.gov/publication/cir1308) supports storage change balanced by incoming and outgoing flows. No leaks, seepage, overflow, uncertain inputs, ecological demand, rainfall prediction or operational safety advice. Slider movement edits a hypothetical release total rather than releasing additional water. All three target balances are required for the fantasy reward.


## Copperlight Workshop — 2026-12-14
Objective: relate voltage, current and resistance for an ideal ohmic resistor, and discover how resistance must change to maintain or double a current. I = V/R. Six journeys use first voltages 6, 8, 10, 12, 14 or 16 V; the following two locks double that voltage. Target currents are 2, 2 and 4 A. Every exact solution is a whole resistance between 1 and 18 Ω. Each offered setting has positive resistance; no short circuit or open circuit is simulated. The 0–32 A bar has a labelled target and fixed scale, never represents brightness. Display rounding is separate from exact-product acceptance.

Sources verified 2026-12-14: [OpenStax Physics — Ohm’s law](https://openstax.org/books/physics/pages/19-1-ohms-law) supports V = IR and the ohmic model; [OpenStax University Physics — Ohm’s Law](https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law) distinguishes ohmic from non-ohmic behavior; [University of Reading, FLAP — DC circuits and currents](https://www.met.reading.ac.uk/pplato2/h-flap/phys4_1.html) states the constant-temperature condition.

Model boundaries: ideal constant-voltage DC source across one ideal resistor at constant temperature, ideal meter/wires with zero resistance, steady states only. Heating, power ratings, source limits, wire losses and transients omitted. No claim that real bulbs or every electrical component have constant resistance. The artwork is fictional decoration and supplies no measurements or wiring instructions. Only on-screen experimentation is required. All three current matches are necessary for the fantasy sigil.


## Shellsong Archive — 2026-12-15
Objective: identify all categorical values occurring with the greatest frequency. A mode is a value or category, not its frequency count. Stages contain one, two and three modes; the most frequent categories repeat and at least one other category has a lower frequency. This avoids the differing classroom conventions for all-distinct or completely uniform data. Optional grouping preserves multiplicity and changes only record order. Six variants rotate the category assignments and, for the last two journeys, increase all counts by one.

Sources checked 2026-12-15: [NIST Dictionary of Algorithms and Data Structures — mode](https://xlinux.nist.gov/dads/HTML/mode.html) explicitly includes every value tied for greatest frequency; [OpenStax — Mean, Median and Mode](https://openstax.org/books/contemporary-mathematics/pages/8-3-mean-median-and-mode) distinguishes mode from mean/median and discusses multiple modes.

A–D are invented nominal shell-shape codes, not measurements, species identifiers or biological survey results. Every tile represents one record; artwork shells are decorative and excluded from counts. No real collection or handling of animals is requested. The reward requires exact sets in all three records; missing a tied category or adding a lower-frequency one fails without penalty.


## Lanternwing Survey — 2026-12-16
Objective: infer a population estimate by matching the marked proportion in a second sample to the marked proportion of the whole population. Simple Lincoln–Petersen estimate N = M × C / R, where M is initially marked and released, C is the entire second sample and R is the marked subset of C. Six journeys use M = 10, 12, 14, 16, 18 or 20; three independent records use (C,R) = (12,6), (18,6), (24,4). All have R > 0 and feasible estimated populations at least M+C−R. The slider proposes 0–120 whole individuals. Reward checks exact arithmetic, not knowledge of an actual hidden population.

Sources checked 2026-12-16: [USDA Forest Service — Performance in Wild Ungulates](https://www.fs.usda.gov/psw/publications/documents/psw_gtr106/psw_gtr106.pdf), section Mark-Recapture Methods, gives the simple estimator and notes its bias and corrected alternatives; [US Fish and Wildlife Service — Population Estimate: Mark-Recapture](https://www.fws.gov/sites/default/files/documents/2024-04/1508.pdf), chapter 13, describes initial marking, later samples and population-change limitations.

Model assumptions: no births/deaths/immigration/emigration between samples; marked individuals mix thoroughly; marked and unmarked individuals have equal capture probabilities; marks remain recognizable and do not alter survival or capture chance. All records are invented and independent. No random sampling, confidence intervals, trapping mechanics, tag loss or estimator bias correction is simulated. The estimated population is not guaranteed to equal a census; real sampling introduces uncertainty and the simple estimator can be biased. Decorative lanternwings are fictional, and only on-screen experiments are required. Never count artwork insects as survey data.

## The Starfall Clock — 2026-12-17
[NASA’s transit explanation](https://science.nasa.gov/exoplanets/whats-a-transit/) describes how a planet crossing a star blocks a little light. We assume a single planet crosses once each orbit at a constant interval. Consecutive dips give the period. Missing one doubles the observed gap. A broken line marks missing data. The three invented curves exaggerate dimming and use whole days, schematic shapes and perfect timing. Real signals can include noise and other causes of dimming. Only timing is scored.

## 2026-12-18 — The Glasswing Bazaar / 琉璃蝶市集

[Oscar Levin, Discrete Mathematics, Coloring](https://discrete.openmathbooks.org/pdfs/discrete-text-sp2013.pdf#page=43) defines proper vertex colouring. A cord represents an undirected edge. Triangle vertices are pairwise adjacent and require three distinct colours. Every proper colouring within the given palette works. The puzzle omits colour minimisation. In the timetable analogy a club meets once for one whole slot and a shared member requires different slots. The chest and lights are fictional.

## 2026-12-19 — The Tremor Vault / 震波寶庫

[USGS, The Science of Earthquakes](https://www.usgs.gov/programs/earthquake-hazards/science-earthquakes) explains how P waves outrun S waves. With constant speeds and a shared straight path of length d, the delay is d × (1/vS − 1/vP). Independent clock offsets cancel within each record. Each set represents a single fictional quake in uniform rock with exact whole-second arrivals. Real paths and speeds vary. The exercise ranks source distances only. A single delay cannot give direction or magnitude. The brass instrument and locks are decorative.

## 2026-12-20 — The Jade Skyship / 翡翠飛船

[Illustrative Mathematics, Using Volume to Understand the Associative Property of Multiplication](https://tasks.illustrativemathematics.org/content-standards/MD/5/C/5/tasks/1655). Each full layer holds length × width unit cubes. Multiplying by height counts all layers including hidden cubes. Internal dimensions are whole units, with no packing gaps or padding. The diagram shows only visible faces. The story artwork is decorative.

## 2026-12-21 — The Saltglass Shrine / 鹽晶神殿

[OpenStax Chemistry 2e §10.6](https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids) describes ionic lattices and the simplest Al₂O₃ ratio. In this model of binary ionic solids, counts times signed charges sum to zero. Multiples also balance but only the smallest positive numbers describe the requested empirical formula. Rows and colours are counters, with no inference about actual crystal structure, colour or formation. Only virtual tiles are used.

## 2026-12-22 — The Firefly Causeways / 螢光群橋

[NetworkX, Bridges](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.bridges.bridges.html) explains why removing an edge outside any cycle disconnects a connected graph. Each physical crossing is a two-way edge. Only lettered islands are junctions. The model checks one closure at a time, assumes equal token costs and ignores loads, terrain, capacity and structural design. Each partition needs at least two crossing edges so that one remains available after a closure.

## 2026-12-23 — The Coral Census / 珊瑚礁大調查

[Biology LibreTexts, Species Richness and Diversity](https://bio.libretexts.org/Courses/Norco_College/Principles_of_Ecology/05%3A_Community_Ecology/5.05%3A_Species_Richness_and_Diversity) and [Community Ecology, page 4](https://esports.bluefield.edu/textbooks-009/campbell-biology-chapter-community-ecology-us.pdf#page=4). Observed richness counts species recorded at least once. Evenness concerns their relative abundances. We test only perfect evenness, when all positive counts match. Each fictional record has 12 observations and four possible species. Zero means undetected. The exercise makes no inference about total reef diversity or health. All observations are virtual.

## 2026-12-24 — The Snowbell Tower / 雪鈴鐘樓

[MIT Laboratory for Computer Science, TM-172, p. 26](https://publications.csail.mit.edu/lcs/pubs/pdf/MIT-LCS-TM-172.pdf#page=26) explains the two-to-one frequency ratio of an octave. Frequency in hertz counts cycles per second. Each trace shows 0.020 seconds, so 400 Hz gives eight cycles. The puzzle models a single sine tone per note, with gentle fades in playback. It ignores the many simultaneous partials of a physical bell. The artwork supplies no measurements.

## 2026-12-25 — The Starlight Sleigh / 星光雪橇

[Google OR-Tools, The Knapsack Problem](https://developers.google.com/optimization/pack/knapsack). Each parcel is indivisible and available once. The single constraint is total mass, with independent loads and additive fictional star values. The game compares feasible subsets recursively and accepts all optimal scores. The test independently enumerates bit masks. Physical size and sleigh dynamics are outside this model.

## 2026-12-26 — The Light-Year Letters / 光年密函

[NASA Science, What is a light-year?](https://science.nasa.gov/exoplanets/what-is-a-light-year/) explains the distance light travels in a year and why we see distant objects in the past. For stationary endpoints in a common frame, a vacuum path of d light-years takes d years. Instant reflection doubles the path. Each year tick represents the same calendar instant in a simplified uniform year. The envelope represents a pulse. Route lengths are normalised to the display, and dates refer to fictional signals.

## 2026-12-27 — The Lotus Fleet / 蓮燈船隊

[Common Core 6.RP.A.3.c](https://www.thecorestandards.org/Math/Content/6/RP/) defines percent as a rate per hundred. For N lamps and p percent, the exact count is N × p ÷ 100. All combinations give whole lamps. Only the grid counts. The painted lights and magical bridges are story elements.

## 2026-12-28 — The Frost Rail / 冰霜鐵道

[The Physics Classroom, Solving Problems Using Momentum Conservation](https://www.physicsclassroom.com/getattachment/Physics-Video-Tutorial/Momentum-and-Collisions/Solving-Collision-Problems/Lecture-Notes/LessonNotes.pdf?lang=en-US) supports the isolated system model. Right is positive. The joined velocity is (m₁v₁ − m₂v₂)/(m₁ + m₂) for opposing speed magnitudes. On the level track we neglect external horizontal impulse. Carts stick, so kinetic energy need not be conserved. Arrows share a scale rescaled per trial. The treasure locks are fiction.

## 2026-12-29 — The Hundred Doors / 百門寶殿

[Saginaw Valley State University, Math Olympics solution 1](https://www.svsu.edu/media/matholympics/docs/matholympicspdf/solution1_2007.pdf) explains how positive factors pair except at the square root of a perfect square. All 100 doors start closed. Each gallery shows six doors after up to 2, 5 or 100 passes. Only the final pass count of 100 guarantees that every divisor has acted on every door.

## 2026-12-30 — The Dew Garden / 晨露花園

[US National Weather Service, Dew and Frost Development](https://www.weather.gov/source/zhu/ZHU_Training_Page/fog_stuff/Dew_Frost/Dew_Frost.htm) describes saturation and cooling of surfaces. The model holds ambient air at 25 °C and fixes water vapour pressure within each garden. It marks saturation onset as dew at equality and condensation below it. Each trial starts with a dry leaf. Whole-degree thresholds and instantaneous readings omit drop growth, evaporation history and wind. All temperatures are above freezing. The giant pearl and key are fictional.

## 2026-12-31 — The Midnight Relay / 午夜接力

[RFC 3339 section 4.2](https://www.rfc-editor.org/rfc/rfc3339#section-4.2) defines the signed offset as local time minus UTC. Add it to the UTC instant to get the local clock and date. Fictional cities have fixed offsets and no daylight changes. The dial uses half-hour steps from noon UTC on 31 December 2026 to noon UTC on 1 January 2027. Bells and the pearl are story elements.

## 2027-01-01 — The Sunrise Airship / 晨曦飛船

[NIST Dictionary of Algorithms and Data Structures, finite state machine](https://xlinux.nist.gov/dads/HTML/finiteStateMachine.html) defines the state and input transition model. Each flight uses six island states and two inputs. A row and column identify exactly one next island, including self-loops. The move budget and undo history are game controls outside the compass model. The fictional routes do not simulate aerodynamics.

## 2027-01-02 — The Cloud Palace Laboratory / 雲宮實驗室

[Chemguide, Phase diagrams](https://www.chemguide.co.uk/physical/phaseeqia/phasediags.html) explains equilibrium phases at a given temperature and pressure. The fictional pure substances follow one solid–liquid–gas sequence at the same fixed pressure, with no decomposition or supercooling. Trials use fresh portions at equilibrium and avoid boundary temperatures where phases can coexist. Only the listed candidates are possible. Vessel colours and magical vapour are decorative. No real experiments are required.

### Visual models for Cloud Palace and the Atomkeeper’s Forge

The dial chooses three separate equilibrium observations at the same pressure. The six moving dots distinguish ordered, pooled and dispersed states qualitatively. Spacing, speed and density are illustrative. The forge pairs atoms of the same element across a balanced equation. The motion illustrates conservation and regrouping only. Paths and timing do not represent a reaction mechanism. Both use the sources and constraints in the original mission notes above.

## Side quest model notes

The short tasks use the same subject references as their parent missions. Values and icons are illustrative. Each experiment is virtual. Diagrams show changes and comparisons and omit scale unless a unit is given.

The transit uses a uniform disc and an idealized flat dip of one percent during full overlap. Partial ingress and egress are omitted. Light travel assumes travel in vacuum. The clock task uses a fixed UTC+8 offset. The day cycle assumes equal day and night. The dew example assumes a fixed dew point. The seismic and echo examples assume constant speeds and direct paths. The pendulum uses the small-angle period ratio. The force models ignore friction and losses. The graph of the lever illustrates torque direction. Pressure assumes equal load distribution.

The diffusion example approaches equal average concentrations in fixed steps. Individual molecules continue moving at equilibrium. Osmosis assumes equal pressures and equal solute units that cannot cross the membrane. Changes in pressure and nonideal solution behaviour are omitted. The quadrat task explores how selecting plots can change a sample mean. Deliberately matching a target mean would bias a survey. Tagged fish are assumed well mixed in a closed population. The three fish groups represent counts in a diagram. No animals change species. The plant setup controls water and light with all other conditions treated as equal.
