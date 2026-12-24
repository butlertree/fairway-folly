# Changelog

## Cup appearance and putting camera

- Removed the duplicate distant cup marker and off-screen arrow on all greens. Start the putting view directly at address to avoid sweeping across two coordinate systems. Hide the idle ring when centered on the cup and keep it visible during pullback. Verified Hole 2 at phone width and Hole 18 on desktop. All 232 tests and the build passed.

## Natural approach routes

- Reshaped contours on all 18 greens and tuned four pin areas on each. Matched approach shading to putting light and aligned the surrounding terrain with each outline.
- Fit the putting overview to the real fringe on narrow screens. Added a Woodland Trio option for 13, 14 and 18, last-shot details in the menu and finish feedback for long putts.
- All 232 tests passed, including two approach lines finishing at least ten feet apart on every hole, 72 pin locations and portrait framing. Production build and release gate passed. Inspected Hole 13 at desktop and phone sizes in the browser. Physical phone testing remains outstanding.

## December 5, 2026 — Rounded greens and readable putting

- Replaced full-width dividing shelves and amplified transitions with 18 arrangements of broad rounded hills, shoulders, and swales. Kept four safe pin areas per hole and exact approach landing positions.
- Added checks for controlled gradients and slow balls stopping within three feet at sampled lies across every green, rather than long automatic rollbacks.
- Kept the bright aiming ring flat on the grass, with a minimum visible width and an off-screen edge pointer. Replaced arrows with optional animated downhill dots and faint trails; steeper slopes flow faster. Read green starts off to preserve the natural view and respects reduced-motion settings.
- Brought the address camera closer, corrected its vertical target to follow green height, and added a minimum visible cup size at distant views. Enlarged the close-up cup opening and its capture boundary together so the ball fits more comfortably.
- Strengthened slope shading and verified phone-sized short/long putts, pull-back input, and slope toggle.
- Verification: all 230 tests passed, including 72 pin locations and simulated 18-hole play. Production build and release gate passed. Physical phone testing remains outstanding.
- Published December 5 as `36f2a3f`. GitHub tests/build/deployment passed; live HTML serves the new assets and animated flow styles.

## December 2, 2026 — Stronger greens and shared-device rounds

- Added offline pass-and-play for 2–4 players over 3, 9, or 18 holes, with individual scorecards, handoffs after each hole, and saved progress.
- Kept club name, full-power carry, and selected-power carry visible throughout the swing meter.
- Increased all 18 greens’ individual ridges, shelves, and breaks while retaining safe resting areas and four fair pin locations.
- Reused full course scenery during putting; corrected forest bounds so trees remain visible when orbiting, and prevented the camera from descending beneath terrain.
- Resurface saved putting lies without changing their position or score after terrain changes.
- Verification: 227 automated tests passed, including 72 pin areas, full-course simulated play, and pass-and-play save validation. Production build and release gate passed. Browser checked two-player handoff, phone swing layout, and green scenery/camera. Physical iPhone/Safari testing remains outstanding.
- Release pushed to GitHub Pages as 43e19f8 on December 2, 2026.

## November 30, 2026 — Natural greens

- Replaced mini-golf greens across all 18 holes with individual rolling surfaces, shelves, ridges, and valleys.
- Added four distinct fair pin areas per green, shared by approach and putting play.
- Preserve actual approach landing positions; putts can roll through the fringe into the surrounding course.
- Matched putting scenery to the real trees, bunkers, and water; added contour shading and smooth fringe transitions.
- Updated rolling, camera framing, cup capture, and saved-round migration for the new greens.
- Verification: 224 automated tests passed, including 72 pins and an 18-hole simulated round; all 18 green overviews inspected; phone-sized pull-back putting verified. Physical iPhone/Safari testing remains outstanding.

## 0.2.0 — October 30, 2026

- Preserved original handoff as local git baseline; Prototype 13 unchanged.
- Added playable par-four, timed power/accuracy, club/aim controls, curved flight, bouncing, terrain slopes and surface-sensitive rolling.
- Added central pond and left lay-up option, visible exact OB boundary, replay penalties and settled-only green transition.
- Added mapped mini-green, pullback preview, bank putts, bumpers, water, continuously simulated vertical windmill blades on the hole and honest cup drop.
- Added ball-follow and inspect cameras, phone framing, restart guards, VS Code workspace and reproducible dependencies.
- Added 17 regression/integration tests and documented verification limits.

### Player feedback revision

- Moved the windmill onto the actual mini-green with a playable opening, physical support columns and vertical blade contacts.
- Replaced geometric water patches with shared organic shorelines, animated water and shallow/deep colouring.
- Added numeric putting power, estimated rollout, direct power selection and camera-independent drag strength.

## 0.3.0 — October 30, 2026

- Made the freely positioned inspection camera playable, with independent camera/aim modes, optional hidden controls, and orientation preserved on green transition.
- Unified the full-hole geometry, physics and yardage with a true 360-yard tee-to-pin layout. Resized flag, ball and green; calibrated a full straight driver to about 245 yards of carry and 268 yards including roll.
- Added a separate, flat tee box, tee markers and a visible tee under the ball.
- Fixed pond/turf intersections with a submerged bed and level water; removed overlapping grass layers and trimmed the stream to the island.
- Separated rising power from centered accuracy: live percentage, percentage-labelled button, estimated carry, locked power readout and explicit accuracy instructions.
- Converted all player-facing distances to feet or yards.
- Expanded regression coverage to 21 tests, including driver range, real hole distance, tee surface and pond-bed checks.

### Score panel stability

- Fixed score-panel column widths and tabular numerals so live distance updates cannot resize or shift the card.
- Removed ball-position tracking from the putting camera; the mini-green keeps one framing throughout a putt.

## 0.4.0 — October 30, 2026

- Added a real cup opening, lip and dark interior, a 1.5-second ball-centering/drop animation, close-up finish camera, score celebration/confetti and replay button.
- Added counted tap-in putts within 8 feet; distant/moving balls cannot use them.
- Replaced camera/aim mode buttons with direct gestures: drag to rotate, click to aim, pull from the ball to putt.
- Added high-contrast planned aim lines, labelled carry targets, OB warnings, visible sky-view ball markers and actual flight trails. Phone sky framing keeps the ball above the controls.
- Increased power/accuracy meter speed and retained clear percentage/strike feedback.
- Expanded regression coverage to 29 tests.

## 0.5.0 — October 30, 2026

- Replaced aim lines with target discs and a small contrasting direction arrow; old trails disappear once the ball rests.
- Kept the mini-green artwork while making it play as an 18 × 30-foot hole; remapped putting power for 20 feet at roughly 50%, gentle low-power control and strong 60-foot bank shots.
- Added half-percent putting adjustment and longer pullback travel for phones; enlarged touch targets and checked the four-club layout at 390×844.
- Added a 55-yard high-loft sand wedge with better sand carry retention and lie-aware carry estimates.
- Replaced the swing-power easing curve with a steady-speed sweep so 100% requires precise timing.
- Added a brighter two-sided red/white flag, striped pole and PIN marker.
- Added original synthesized game sounds, a persistent mute toggle and background-tab suppression.
- Expanded coverage to 36 tests, including short-putt calibration, actual bunker escape, power-peak timing and one-time sound events.

## 0.6.0 — November 1, 2026

- Simplified putting to one gesture: touch the ball, pull back/sideways, release. Removed the putting aim slider, strength slider and separate hit button.
- Added a behind-ball putting camera that holds still during the pull and roll, avoids the windmill roof and looks through the arch when needed.
- Replaced the dotted guide with a physical putter head and alignment stripe. Removed the mini-green ball halo and disabled depth writes on the invisible input plane.
- Added a compact, read-only drag-strength indicator and retained optional tap-ins.
- Verified actual desktop and phone-sized drag/release shots; expanded regression coverage to 40 tests.

### 0.6.1 — short-approach visibility

- Improved moving-ball size, follow-camera tracking and flight/rolling labels for short approaches.
- Added a brief settled landing phase before the mini-green reveal.
- Added a repeatable 38-yard pitch regression and verified its flight, landing and reveal in the browser.
- Started a stable production preview on local port 4173, separate from the developer server that reloads when files are edited.

## 0.7.0 — Cascade Reach, November 1, 2026

- Added hole 2: a 520-yard par 5 with broad left layup islands and a narrow central two-shot route over water. All routes use the existing flight, landing and penalty simulation.
- Added an arched wooden bridge green with slope gravity, rail rebounds, exposed-stream penalties and an animated waterfall spilling over the island edge.
- Added Next hole progression, carried scorecards, current-hole restart and direct practice at `http://127.0.0.1:4173/?hole=2`.
- Preserved hole-one windmill and all previous physics regressions. Fixed distant water/shore depth flicker.
- Passed 47 tests and production build. Visually checked desktop course/green and phone-sized putting; real desktop and phone pull/release putts crossed the bridge and entered the cup. Real iPhone Safari was not available.

### November 2 — larger landing areas, clearer overview

- Enlarged both safe islands to roughly twice their previous area and the central risk island to nearly three times its previous area; visible turf and collision use the same dimensions.
- Removed route note banners and overview aim text. Replaced ball/pin text labels with small symbols; the ground aim marker remains visible.
- Revalidated the three-shot safe route and two-shot central route after changed landing physics. The central route now uses full driver for the second test shot. All 47 regressions and production build pass.

## 0.8.0 — sculpted islands and hole navigation, November 2

- Added deep, layered island cliffs, wooded perimeter hills, pine/broadleaf groves, richer lighting and correctly framed elevated terrain on both holes.
- Hole one now has a raised tee, raised green and rolling fairway terrain. Hole two has ascending landing shelves and a higher green overlooking the lake. Terrain height remains shared with ball flight/bounce/roll; retained enlarged islands.
- Added accessible Choose hole selector on desktop and phone. Switching keeps each hole's current game in memory within the open session and updates its direct URL. Sequential Next hole flow still carries round scores. Refresh starts a fresh game.
- Passed 48 physics/regression tests, including new elevation assertions, both complete tee-to-cup routes and safe-three/risky-two par-five routes. Browser verified both scenes, switching, retained club selection and 390×844 selector/layout.

## 0.9.0 — course-first controls, November 2

- Removed the large title and default shot panel from play. Menu contains hole choice/restart/sound; Play shot opens the controls on demand. Controls hide during flight/roll, overview recenters when closed, putting uses a small bottom gesture/power hint.
- Added island distances from current ball and one-click aim for each island; Aim at pin lines up the approach. Enlarged full-course flag and added clear red/white PIN/CUP beacons.
- Replaced the compressed putting-entry band with a wider, approach-quality-based mapping: close approaches start close to cup, outer-green landings start further away with lateral variation. Preserve actual approach landing data and avoid starting in pools or solid obstacles.
- Prolonged full-course rolling plays at 3× then 6× speed; physical integration, path, penalties and final lie remain unchanged. Flight and mini-green putting remain normal speed.
- 50 tests and production build pass; real browser checked clear desktop/mobile overview, yardage aiming, menu and pull/release putting.

## 0.10.0 — target markers, hybrid and real cup, November 2

- Tapping the course leaves a persistent target ring and one compact yardage marker. Heightfield ray intersection matches raised islands; island aim buttons also set the same target. Yardage is distance to the selected point, not a guaranteed carry prediction.
- Added Hybrid (200yd carry) between Driver (245) and 7 iron (155).
- Each settled full shot and penalty replay automatically aligns toward the pin and clears the previous target. Player selection overrides that direction until the next shot finishes.
- Terrain-aware follow camera clears nearby slopes and pulls back for steep uphill approaches. Full-course ball uses a minimum readable screen size and remains visible over terrain; mini-green ball retains normal depth occlusion for cup entry.
- Replaced gold-edged dark opening with recessed white cup liner, soil/turf cut edge, depth shading, bottom socket/drain details. Capture opening and scoring unchanged.
- 55 tests and build pass. Desktop/390×844 landing taps, hybrid selection, uphill camera and counted tap-in/cup finish visually checked.

### 0.10.1 — movable behind-ball camera

- Enabled orbit, zoom and pan in behind-ball view for full golf and putting. User-adjusted views remain in place instead of being overwritten every frame.
- Added Reset camera (compact reset arrow on phone). Full shots still follow their flight; cup animation retains its close-up.
- Camera drags do not change aim. Pulling from the mini ball temporarily disables camera controls, then releases exactly one putt. A second pointer cancels a pending ball pull rather than accidentally firing it.
- 55 regressions/build pass. Real desktop rotate/zoom/reset, unchanged zero-degree aim/zero strokes, and a counted putt from a manually rotated view verified. Phone-size reset layout checked; physical multi-touch not available.

## 0.11.0 — satisfying finishes and crisp impacts

- Added 14px separation between primary finish action and Play hole again, plus space before score totals.
- Rebuilt synthesized swing/putt impacts with transient clicks, short resonant body and low impact weight. Cup finish now layers a decaying liner rattle, hollow resonance and bottom drop.
- Earned eagles trigger a bald-eagle swoop; birdies trigger a smaller songbird fly-in, with matching chirps. Original SVG artwork and CSS wing animation; reduced-motion preference uses a gentle fade.
- Added score-gated eagle/birdie audio events once on legitimate completion; muted/hidden-tab handling preserved.
- 56 tests/build pass. Browser verified actual 3-stroke eagle and 4-stroke birdie via counted putts, fly-in elements, desktop/phone button gaps and sound toggle. No subjective audio audition claimed.

### 0.11.1 — illustrated tee plaques

- Replaced blank tee boards with framed ivory/green/gold course plaques on both holes, including original island-and-flag crest, The Verdant Isles course name, hole number, par and yardage. Hole two also names Cascade Reach.
- Both faces carry correctly oriented lettering, with wooden support posts. Kept the plaques outside the shot line and used a local high-resolution canvas texture with no external artwork/font fetches.
- Production build and existing 56 regressions pass; both tee scenes inspected in browser.

## 0.12.0 — surface foley, clear shot risk and a proper putter

- Investigated sound sources; added Kenney Impact Sounds CC0 foley with original license and provenance. Trimmed local mono WAV derivatives load once after a gesture; no third-party requests during gameplay.
- Turf/rough/green/sand landings now emit distinct physical-contact events with impact-strength thuds and varied foley layers. Added dry recorded bank/cup layers, subtle wind and a master peak limiter. Club strikes have separate driver/hybrid/iron/wedge/putter profiles and power-based weight; removed metallic strike layers/high ringing tones.
- Added development sound comparison page at `http://127.0.0.1:5173/?soundcheck` for auditioning each effect independently.
- Removed floating predicted Out of bounds label. Full-power boundary risk now appears explicitly in shot controls, separately from the selected target/current lie.
- Replaced block-and-stick putter with bevelled metal head, face insert/grooves, raised alignment mark, curved hosel, steel shaft and rubber grip. Pull/release mechanics unchanged.
- 59 tests/build pass; all 10 PCM clips validated and decoded in browser. Compared driver/iron playback paths, verified warning clears with shorter club, and counted a putt with the new model.

### 0.12.1 — clear putter facing and audible fly-ins

- Reshaped putter into a front blade with distinct open rear cavity/heel-toe weights. Removed rear plate that looked like a second striking face. Centralized pose and verified the grooved local −Z face stays at ball contact for all aim directions.
- Birdie now plays clear modulated chirps; eagle has a substantially louder, lower, raspier procedural call. Delayed call timing to the visible fly-in (about 1–2 seconds after completion), rather than sounding while the bird is still offscreen.
- Added birdie/eagle audition buttons to DEV sound check. 60 tests/build pass; browser call playback paths had no errors; actual drag putt still counted once.

## 0.13.0 — upright tees, recorded contacts and river outlet

- Both tees start upright looking down the hole; free camera remains available. Removed hovering ball HUD dot.
- Separate recorded driver, iron, wedge and putter contacts; wooden-club substitute for hybrid. Stronger driver smash at 97–100%. In-game audio credits included.
- Extended hole-one river over the island edge with waterfall/foam; embedded rocks on supported terrain.
- 65 tests and production build pass. Both desktop tees and waterfall inspected; all 19 sound clips decoded and impact playback paths ran without errors.

## 0.14.0 — Kingfisher Cove and richer putting islands

- Added hole 3, Kingfisher Cove: 165-yard par 3, island green, sculpted hills, wrapping lake, pale hillside path and stone-gate putting challenge. Menu and next-hole progression now cover a three-hole round.
- Replaced plain putting boards with textured turf, planted island surrounds and layered banks; holes 1/3 have curved corner banks with matching collision geometry. Hole 2 retains its bridge/stream opening.
- All tee boxes have bevelled raised grass edges; Cascade Reach now has a raised level terrain shelf. Revalidated safe/risk routes after the elevation change.
- A slow grounded full shot crossing the actual regulation-size cup can hole out without a putt. High/fast shots and near misses do not capture. Preserves stroke count and animates cup entry; added hole-in-one title.
- 73 regression tests and production build pass, including a complete three-hole scored simulation. Browser checked new tee/overview, live swing/flight, pull-release putt, tap-in/cup completion and 390×844 finish layout.

## 0.15.0 — wind and Kingfisher falls

- Added per-hole 4/6/5 mph breezes with deterministic gentle gusts, physical flight drift/carry, camera-relative wind arrow, mph/gust readout and Menu calm toggle. Putting is sheltered. Calm simulation fixtures remain reproducible.
- Connected Kingfisher lake to a carved spillway and animated waterfall over its shared island cliff; reused the waterfall rendering for both holes. Flags respond to wind.
- Added 60 mini-golf concepts and a recommended waterfall-grotto redesign for Kingfisher; concepts are not represented as implemented obstacles.
- 76 tests/build pass; inspected waterfall and wind HUD in browser, including calm toggle.

## 0.16.0 — three signature putting gardens

- Hole 1, Mill Garden: flowering planters, stone bank route, mill cottage, turning waterwheel and overflow waterfall. Existing timed windmill remains a physical obstacle.
- Hole 2, Moon Garden: pavilion, stone lanterns, planted rock gardens, angled banks, detailed moon-bridge rails and animated spillway. Bridge and stream-side routes remain playable.
- Hole 3, Waterfall Grotto: mossy rock arch with a playable tunnel, side route, overhead stream and waterfall pool hazard. Removed generic stone discs. Roof fades when it intersects the camera sightline; address camera stays below the tunnel ceiling.
- Shared circle/capsule data drives garden obstacle rendering, collision and safe approach placement. Kept original scoring, full-shot hole-outs, cup animation and pullback controls.
- 81 tests/build pass. Completed a real pull/release putt through the grotto to the cup in desktop and 390×844 browser views. All three scenes inspected without console errors.

## 0.17.0 — family playtest, rotating cups and responsive shot timing

- Added Play Course setup, named three-hole rounds, correct live/completed totals, device-local family leaderboard and cross-device scorecard links/import. Rankings filter by matching conditions and cup layout; no live server synchronization is claimed.
- Calm/Windy/Stormy presets now control gusts, flag motion, drifting clouds, storm lighting and lightweight rain. Reduced-motion preference suppresses animated weather effects.
- Four safe fixed cups per green rotate between new rounds and remain fixed during play. Physical flags, aim, yardage, green-entry mapping, cup meshes/cutouts, camera, tap-ins and full-shot hole-outs share the chosen position.
- Double/triple/quadruple bogey names, disappointed sound, and playful encouragement replace inappropriate celebrations. Round Even par wording replaces Round E.
- Meter animation uses compositor transforms and direct press timestamps; scenery stays memoized instead of rebuilding with HUD refreshes. Fixed stale Start Swing disabled state and stale club carry text after motion/club changes. Rolling playback now eases gradually to 2.5× rather than jumping to 3×/6×.
- Fixed grotto ball visibility with complete canopy cutaway based on the actual ball, plus a lower exit camera.
- Added GitHub Pages workflow and base-aware asset/audio URLs. Public repository creation/push/Pages authorized by Chris on November 2, 2026. Local original history and handoff are retained.

## 0.18.0 — November 2, 2026

- Smoothed ball rendering between fixed physics ticks and eased camera position and look target together. Disabled orbit damping during automatic full-shot tracking to prevent competing camera movement.
- Moved live putting power and estimated distance to the top of the phone screen while pulling; hid the lower hint during the gesture.
- Raised the grotto address camera and cut away obstructing roof/support scenery, retaining low bank footprints.
- Replaced synthesized cup contact with a CC0 recording of a real golf ball entering a cup, synchronized to the rim drop.

## 0.19.0 — November 2, 2026

- Added original holes 4–6: Amberlight Bluff (390-yard par 4), Willowspire Reach (535-yard par 5), and Starfall Sanctuary (142-yard par 3). Each has raised tees, sculpted terrain, broad landing areas, shared water boundaries, bunkers, landmarks and a cliff waterfall.
- Added Tideglass Garden, Clockwork Orchard and Starlight Labyrinth miniature greens with distinct scenery, timed physical gates or crescent bank lines, pools, four cup positions and camera-safe low obstacles.
- Play Course now offers 1–6 holes, with matching par/yardage, correct final-hole behavior and scorecard sharing. Leaderboards compare equal-length rounds; existing three-hole scores are preserved.
- Added route/width/water/gate/cup/scorecard tests and extended the full integration playthrough to six holes. Research scope, primary sources and original design decisions are in docs/HOLES_4_TO_6_DESIGN.md.

## 0.20.0 — November 2, 2026

- Replaced all coarse painted bunker patches with smooth, sculpted sand bowls, clean cut grass lips, subtle raked-sand texture and deeper pot variants. Eighteen bunkers now span the six holes, adding nine hazards while retaining tested safe routes.
- Bunker outlines, sand lies and depressed ball-contact surfaces share one data set. Detailed collars join the interpolated terrain mesh; masked underlying grass cannot poke through the sand.
- Repositioned Kingfisher's small bunkers to clear both water and green; kept the larger landing shelves open. Calibrated sand-wedge distance retention for the new depressed lies.
- Added coverage for all bunker boundaries, depth/floor/lip continuity, every pot's lofted escape, and terrain collar joins.

## 0.21.0 — November 3, 2026

- Simplified the phone HUD to one slim score strip; moved reset/wind away from the flag and placed detailed round information in Menu. While pulling a putt, optional HUD panels disappear.
- Replaced the large top putting-power card with a compact side readout that chooses a position clear of the cup, ball and pulling finger, and stays anchored during the gesture.
- Replaced distant fixed overview positions with screen-fitted tee-to-green and miniature views; removed the upward phone camera shift and cleared orbit damping on view changes.
- Added swept physical flagstick contacts, deflections, a short visible staff wobble and dry impact sound, using the staff's rendered dimensions and selected pin placement. Slow grounded cup captures remain possible with the flag in.
- Deferred initial audio activation to a user gesture and added a local favicon.


## 0.22.0 — November 3, 2026

Private two-player matches on Supabase: guest player identities, invitation links, selectable 1–6-hole rounds, fixed weather and pin placement, alternating first player by hole, shared scorecards, settled-shot save/resume, duplicate-safe score submission, winner/tie results and another-match flow. Solo play remains available.

Data tables are private with RLS enabled and no direct client grants. Participant-checked RPCs enforce turn order and revision checks. Browser uses only the publishable key. Guest access stays tied to the browser; live spectating, cross-device account recovery and server-replayed competitive score validation are not part of this private beta.


## 0.22.1 — private design studio (unreleased)

Development-only profile portrait/outfit/badge/scorecard-theme prototypes and Moonlit Garden, Autumn Forest and Snowy Village visual previews on the first three existing holes. Decorations, lighting and seasonal particles are cosmetic. Normal game and multiplayer do not load or expose the studio. Production build now rejects leaked preview UI, styles, storage keys or environment catalogue. No purchases, public profile rollout, golfer character or swing-control replacement.

## 0.23.0 — November 3, 2026

- Parked the design studio and focused normal play on the six existing holes.
- Six distinct curved putting outlines now share rendering, aiming and bank physics. Replaced the grotto with an open cascade garden; fixed bumper-center and bridge-side contacts and cut away foreground scenery that obscures near-wall balls.
- Amberlight Bluff is now a 445-yard right dogleg, 55 yards longer, with additional landing and greenside bunkers. Its lighthouse is 50% larger and embedded in the terrain.
- Willowspire Reach creek now crosses at the foot of the green hill; removed the separate right landing pad and added a fairway bunker. Course total is 2,167 yards, par 24.
- 127 tests pass, including six-hole playthrough, reachable putting regions and edge-rest escape audits.

## 0.24.0 — November 3, 2026

- Reviewed bunkers across all six holes against drive, layup and approach landing zones; moved/resized hazards into play while retaining clear safe routes. Added a bunker to Cascade Reach's risky island.
- Strengthened club-specific sand distance penalties and display the reduced carry on each club button. All deep pots retain lofted sand-wedge exits.
- Club-specific straight accuracy windows now grow progressively from driver to sand wedge, with matching visual feedback and actual shot response.
- Added Seabell Headland (202-yard par 3), Copperpine Bend (460-yard left-dogleg par 4), and Azalea Crown (602-yard par 5), with three original mini gardens and four pin placements each. Nine holes total par 36, 3,431 yards, 35 bunkers.
- Solo rounds, scorecards and private matches support 1–9 holes. Applied the compatible match-length migration; existing match data and security rules preserved.
- Removed overlapping stream/lake water surfaces and excluded decorative landmark trees from water and cliff-edge positions.

## 0.25.0 — November 4, 2026

- Central mini-golf cups on all nine greens, independent of the unchanged four full-size flag placements. Full-size landing direction and proximity now determine the miniature putting lie; removed the old minimum-distance offset, clamping and common repositioning lanes.
- Close approaches retain short putts; a one-yard approach leaves a three-foot putt on the same side of the cup. Longer distances compress smoothly to fit each green, with local safe placement around hazards instead of a shared starting spot.
- Waterwheel Run: west curved bank route and relocated timed mill gate. Two-Tier Garden: raised central terrace with shared rendered/simulated slope and uphill pace control. Cascade Crossing: broad curved bridge, real stream hazard and dry outside route.
- Repositioned other garden banks, moving gates and planters to retain a clear central finishing area and connected access from all sides.
- Surface-aware putter, ball, cup, drop animation and camera heights. Initial approach lies remain still until played; slopes affect moving putts. Tap-in requires a clear line and accounts for elevation.
- Existing private-match putting snapshots migrate without removing strokes or history; unplayed approaches remap from the original full-size landing when available.

## 0.25.1 — November 4, 2026

- Moved the hole-2 mini-green bank fully clear of its pond; rendering and collision share the corrected endpoints. Added an edge-clearance regression check.
- Sand wedge automatically selects on a settled sand lie. For steep nearby lips, its launch opens into a higher, shorter escape arc using the same gravity/contact simulation. Lip sampling is cached so power/accuracy animation does not repeatedly rebuild the terrain profile. Carry estimates reflect the selected escape trajectory. Sand distance penalties remain.
- Moved two hole-2 island bunkers slightly inward to leave practical dry recovery space while continuing to guard their landing zones.
- Narrowed perfect accuracy windows for every club: Driver 2.5%, Hybrid 3.2%, 7 iron 4%, Wedge 4.8%, Sand wedge 5.5% of meter width. Sharp green-zone edges match the actual straight-strike interval.

## 0.26.0 — November 4, 2026

- Rebuilt hole 9 as Azalea Hollow: one continuous right dogleg through an irregular forested valley. A broad hilltop shoulder supports the tee. Tall physical trees prevent direct corner cutting; both a three-shot route and a demanding two-driver route with a right-curving second shot are playable.
- Added closer, irregular woodland and sculpted rough/green surrounds on holes 2–8. Shared tree crowns/trunks drive instanced rendering and swept ball collision. Unified grass colors, including hole 8.
- Reduced initial push/pull and made sidespin progressively curve the ball through flight, preserving horizontal speed in calm air.
- Replaced hole 9’s generic putting obstacles with open flowering spiral banks, a timed petal gate, and an outside water feature. Good approaches retain a clear central putting area.
- 153 regression checks and production build pass, including nine-hole integration, bunker recovery, mini-green connectivity/escape and curved two-shot routing. Desktop browser landscapes inspected; physical phone testing pending.

## 0.27.0 — November 4, 2026

- Swapped complete holes 7 and 8: Copperpine Bend is now the seventh (par 4), Seabell Headland the eighth (par 3). Yardages, hazards, mini-greens, pin layouts and scorecard pars follow their designs.
- Removed course and mini-green cart paths.
- Added distinct playable slopes to greens 3–9 and subtle outer slopes on green 2, preserving its central terrace and a flat close-approach reward. Turf, ball roll, putter and cup use the same height field. Obstacles sit on the contoured turf.
- Spread hole 5’s planters, banks and moving gates across the green.
- Enlarged the first green’s physical windmill blades from 3.2 to 3.75 feet half-span and .18 to .34 feet half-width. Added 105 instanced, colliding woodland trees to the first full-size hole.
- 159 checks and production build pass, including real sideways break, full nine-hole scoring, 875 bunker recoveries and connected/escapable putting layouts.

- Added 100 irregular trees beside/behind full-size greens 1–5 and 7–9, with broad oaks, slender birches/cypress shapes and willows. Five larger named specimen trees give individual holes landmarks. Hole 6 receives no additional trees; approaches, sand recovery and real island soil constrain placement.

## 0.27.1 — November 4, 2026

- Added two gentle, physically simulated contours to the first mini-green: a rear-left shoulder and an eastern knoll. The windmill passage, three-foot cup reward area, outer banks and forgiving west bank lane remain level.
- Confirmed the ninth mini-green’s existing two slopes remain active. Extended relief and real-break tests to include green 1 and verified level windmill clearance. 160 tests and production build pass.

## 0.28.0 — November 4, 2026

- Stronger crest/shoulder turf colors and directional hill shading make existing slopes more legible on phones.
- Rebuilt all turf openings with a uniform circular inner ring and a flush cut edge; long polygon edges no longer slice across the cup liner.
- Removed mini-green side puddles, shore depressions and hidden water penalties. Hole 3 keeps its stream, curved bridge and real water hazard. Full-size course water is unchanged.
- Putting targets stop at the first actual bank, planter, moving gate, windmill blade, bridge rail or exposed stream.
- Behind-ball putting automatically widens for longer shots and protects ball visibility through rebounds and the return to address. Shot heading stays steady; phone framing reserves room to pull back below the ball.
- 169 checks and build pass, including 9,804 simulated camera frames, uniform cup edges, first-object aiming, all nine holes, bank escapes and 875 bunker recoveries. Browser checked at 390×844 and desktop sizes; a real iPhone/Safari check is still needed.

## Kingfisher Cove immersion pilot

- Fade in the bridge stream on arrival and bring it forward as the ball approaches. Give rolling on the deck, tapping the wooden rail, and striking stone distinct audio.
- Animate the stream toward the waterfall and drive flag, weather, and wind ambience from the same gust used for ball flight.
- Verified all 170 tests and the production build. Checked the bridge green at desktop and 390 × 844 and played a pullback putt at phone size. Physical phone audio remains to be checked.

- Removed the synthetic stream loop from Kingfisher Cove after playtest feedback.

- Widen the behind-ball putting camera during pullback to frame the ball and first-contact or roll target. Keep the gesture mapped to the original camera so the widening does not change the shot.

- Make glancing putts catch or deflect off the cup lip based on line and pace, with a distinct rim sound and visible drop on a lip-in.

- Rebuild Kingfisher Cove with an arched timber bridge and a recessed water channel that meets the cliff waterfall. Safely relocate saved multiplayer lies submerged by the wider channel without adding a stroke.

- Recarve the Verdant Isles stream, with downhill flow, wakes around stones and a connected waterfall. Add gust-driven grass and tree crowns from tee to green, plus brief surface-specific landing effects.

- Extend gust-driven foliage, surface-specific landing effects and directional water motion across the nine-hole course. Add sway to mini-green scenery and keep hazard footprints intact.

- Add a gentle visual breeze in Calm conditions for grass, tree crowns, mini-green foliage and flags while preserving zero wind drift for shots.

- Replace the full shot panel with a compact club picker, optional aim controls, and a slim right-side power and accuracy meter. Animate a glowing backswing and follow-through at the ball.

- Put club selection directly on the course screen, synchronize the glowing swing arc with both meters, and give accuracy a single pass with a slice on timeout.

- Trace swing timing on a tilted loop with full power at the top and straight contact at the ball, followed by a continuous follow-through.

- Replace the club dropdown and aim panel with a compact club strip and direct course aiming. Animate a stylized golfer through the existing swing timing, with club-specific stance, shaft length and head shape.

- Put horizontal power and direction meters below the ball. Play the swoosh and launch at impact only after both values are locked.

- Keep the swing action button fixed between phases, allow changing clubs before impact is committed, and give shots at 95% power or more a brighter, wider trail.

- Let fast centered putts hop at the rim and drop when they land over the opening. Show counted full shots, putts and penalties in the finish banner, and clarify when a short pull was not counted.

- Add private shot-play matches for two to four players, with tee honors, farthest-ball turn order, turn glow and shared shot replays. Existing hole-by-hole invitations retain their original format.

- Clarify shot-play turn status and show standings and opponent lies. Lock regular putting to the active player, support eligible out-of-turn tap-ins, skip already seen replays, and shorten long roll playback.

### Live leaderboard rounds — November 9, 2026

- Added private leaderboard rounds for 2–10 players with independent progress, a live on-course standings panel, and automatic posting after each completed hole.
- Kept shot-by-shot matches available separately for 2–4 players.

### Scorecard reactions

- Added Well played, Great birdie, and Tough hole reactions to completed scores in private leaderboard rounds.
- Made live leaderboard the only mode for new private rounds while retaining existing match links.
- Added private typed comments on completed scores alongside preset reactions.

### Hole 10 — Creekbank Hollow

- Added a 440-yard par 4 with a creek carry, timber footbridge, left waste sand, and a fairway that bends toward the raised green.
- Added Creekbank Terrace, a contoured putting green with a raised central cup, creekside bank, and an animated stream outside the playable bank.
- Extended local course rounds and scorecards through hole 10.
- Removed the bridge approach strips, recessed the waste sand, and added two bankable stone walls to Creekbank Terrace.
- Moved the creek into the right edge of the driving landing area and integrated the putting obstacles into the stone-lined perimeter bank.
- Added a playable stone culvert to Creekbank Terrace and softened the mini creek shoreline.
- Placed four matching stone gates around the Creekbank Terrace cup, with a playable line through each.

### Hole 11 — Sandstone Crown

- Added a 170-yard par 3 with an elevated tee, broad waste sand carry, a left greenside bunker, and a long-grass ridge behind the shallow green.
- Added Boulder Split with two playable putting lanes around a mossy boulder and an open cup area for precise approaches.
- Extended the waste sand to the front of Sandstone Crown's green, enlarged the back-right bunker, and restored mixed woodland around the sand valley.
- Set Boulder Split's stone outcrop between a lower inside lane and a wider, banked route.
- Reworked Hole 11's putting layout into an asymmetric sandstone shelf with a low swale and a banked route around a sandstone ridge.
- Regraded Hole 11's putting rim to keep balls from draining to the wall and added an angled sandstone rail with a tested bank line to the cup.
- Connected Hole 11's bank face to a sandstone shoulder and verified a one-putt line from eight wide approach directions.
- Added a second bankable sandstone elbow on the opposite side of Hole 11's green.
- Shaped Hole 11 around actual tee-shot lies. A short hybrid approach now leaves a screened cup and a tested bank, and the putting shelf has a more angular outline.

### Hole 12 — Timberroot Vale

- Added a 525-yard par 5 with two fairway shelves separated by a recessed waste valley, mixed woodland, and a steep approach to an elevated green below a ridge.
- Added The Root Bank, an asymmetric, contoured mini green with a fixed offset cup and a bankable exposed pine root. Actual three-shot finishes demonstrate both a close tap-in and a wider one-putt bank.
- Extended local rounds and scorecards to twelve holes.
- Reworked the Root Bank with a flared pine trunk, branching bark roots, two mossy stone banks, and separate side slopes. Verified one-putt bank lines from three actual approach finishes and a tap-in after the close approach.
- Narrowed Timberroot Vale's first fairway and continued the woodland along the waste valley. Extended the sand to the foot of the green ledge, added playable grass patches and boulders, and reduced recovery carry from the waste. Cleared the line from the layup shelf to the green.

### Hole 13 — Dunewatch Rise

- Added a 430-yard par 4 with stairs to a raised tee, tall dune grass backed by woodland, a right-side bunker at 256 yards, and a left approach slope that feeds onto the green.
- Added The Split Terrace with a soft downhill line from the high shelf and a firmer uphill stone-bank route from the lower shelf. Verified both from actual approach shots.
- Extended local rounds and scorecards to thirteen holes.
- Cleared tall dune grass from the tee and thickened it along the fairway. Extended the drive bunker about 40 yards toward the green and farther into the fairway.
- Raised and deepened the Split Terrace and replaced its stone rails with three flowering planters. Verified a downhill finish and an uphill flower-pot bank.
- Broke Dunewatch’s tall grass into irregular drifts that weave into the woods and gather around the drive bunker.
- Gave Dunewatch finer curved dune grass and an angular putting green with distinct shelves and steeper ramps.
- Filled out Dunewatch’s dune grass and added stronger, coordinated sway in wind.

### Hole 14 — Alderwater Pass

- Added a 440-yard par 4 with a wooded layup, lake carry, false front that sheds short approaches back into the water, and a long rear bunker.
- Added The Grassy Pass with a saddle between two shoulders and one-putt lines from real central and wide approach lies.
- Replaced the steady hiss in Calm with occasional recorded blackbird calls and softened the wind layer in breezier conditions.
- Shortened Alderwater Pass to 340 yards with the near shore about 210 yards away. Added a timber retaining wall, rounded the false-front crest, and added two mounds behind the mini cup.
- Sculpted separate shoulders into the false front, filled in the grove behind the green, and fitted weathered timber to the curved lake edge. A ball rolling over the wall makes a wooden clack before it reaches the water.
- Added visible splashes for airborne water entries and ripples for roll-ins. After a short hold, full-size holes take one-stroke back-on-the-line relief when the island provides a playable dry lie. Mini-golf water and unavailable drops use the previous lie.
- Carried Alderwater's false front into the mini green with a 16-inch rise, a gentler right shoulder, and a dry lower shelf that catches underhit putts. Verified both one-putt routes from real approach lies and a tap-in after a close approach.

### Hole 15 — Cedarfall Hollow

- Added a 185-yard par 3 from an elevated tee across deep waste sand, with collidable boulders, pockets of dune grass, and a shallow green shelf below wooded hills.
- Added The Fallen Cedar, an asymmetric putting green with two timber banks and an open slope. Verified all three one-putt routes from actual tee shots and included Hole 15 in the local round and scorecard.
- Raised Cedarfall's full-size green and shaped the front and right runoffs into the waste sand. Spaced tall trees behind the tee for intermittent shade.
- Blended short tee turf into the shared terrain and added shallow shoulders to the flatter ridge tees. Swapped the cup-rim clank for a soft brush and curved lip-ins along the rim before they drop.
- Matched the short tee turf across all fifteen holes to the richer green on Alderwater and Cedarfall, with a feathered collar and individually grounded signposts.
- Unified fairway, rough, and full-size green colors across all fifteen holes. The putting greens share the same grass tones, with their individual contour shading retained. Reviewed every full-hole and putting-green overview.
- Continued the woodland around the tees with scattered oaks, birches, and cypresses, spaced to preserve the opening shot on each hole.
- Reworked Hole 6's mini green into the Starlight Saddle, with a low pass, a sloping shoulder, and a planted rock border. Removed the decorative fountain and block obstacles, and verified one-putt routes from two tee-shot finishes.
- Added a pair of natural boulders to the Starlight Saddle, with the larger rock on the adjoining flat.

### Hole 16 — Hemlock Elbow

- Added a 380-yard par 4 with a 230-yard valley layup, an uphill approach of about 150 yards, tall trees across the direct tee line, and a left greenside pot bunker. A strong driver hook can reach the apron.
- Added the Half-Pipe Hollow, with a diagonal grassy channel, a cup shelf, and four natural boulders.
- Matched the later greens to the earlier holes with a softer turf transition and removed their decorative perimeter line.

- Standardized the darker grass collar and soft turf transitions on all 16 full-size greens, using Hole 16 as the reference.

### Hole 17 — Crownridge Pass

- Added a 555-yard par 5 with a downhill drive to a waste-ringed landing, then two uphill turns of roughly 35 degrees to the right. The signature oak guards the right side and a ridge hides the green, with a long bunker behind it.
- Added the Crownridge Saddle with two grassy shoulders, a wider breaking route, and four boulders. Verified one-putt routes from two approach finishes.

## November 11, 2026

- Opened the view from Crownridge Pass’s raised tee and added Cedar Gate, a 415-yard finishing par four with a wooded draw chute, greenside bunker, and rear hill.

- Added breaking turf shoulders, a shallow swale, and fallen cedar banks to the Cedar Glade putting green.
- Refined Crownridge Pass, tuned shot shape and carry checks, and made lip-outs follow the cup rim.

- Added per-hole par and total par to solo and multiplayer scorecards. Extended mowing, foliage, putting turf, cup, and edge details across all 18 holes.

- Kept the course renderer alive across hole transitions, reduced touch-device rendering load, and added a restore option for interrupted graphics. Private leaderboard rounds wait for the finished score before advancing.

## Local review — 2026-11-13
- Windmill blade turf clearance corrected; dimples now enabled in full-course play as well as mini greens.
- Simplified quick-round entry, first-tee hints, explicit saved-round resume.
- Added rotating daily three-hole challenge with fixed conditions, personal best and shareable matching scorecards.
- Added challenge and round-checkpoint regressions. See docs/PRODUCT_REVIEW_2026-11-13.md for verified scope and remaining device checks.
- Round setup now exposes 3, 9, 18 and Custom directly. The standard 3-hole option chooses one random par 3, par 4 and par 5, shuffles their order, and saves the exact sequence for resume and scorecards. Custom and daily challenge selections remain explicit. Five targeted round/challenge tests and production build pass. Browser verification was unavailable in this pass.

## Local — uphill aiming and low recovery shots
- Full-course pointer picking now intersects the terrain directly. Uphill taps no longer depend on hitting a horizontal plane at the ball's elevation.
- Added one Normal/Low flight toggle beside the club choices. Low flight uses reduced loft and speed, retains terrain/tree collisions, and updates carry estimates from the same launch calculation.
- Shot style survives settled-state saves and multiplayer snapshots; selecting it does not reset locked power. Normal sand-wedge bunker escape remains unchanged; low flight deliberately does not use the high-loft escape assist.
- Added uphill ray-picking, low-shot launch/carry and saved-state regressions. Browser verification unavailable because the connected browser reported unavailable.

## November 28, 2026 — Controls and course audit

- Fixed mini-green input restoration and expanded the ball’s touch pickup area.
- Prevented overlapping mobile swing controls and improved foreground bank visibility.
- Added factual full-shot results and paused/input-locked swing protection; removed strategy notes.
- Added all-course approach-reward and input regressions; 261 tests and production build pass.
- Recorded visual review and remaining device-testing limits in docs/audit-2026-11-28/README.md.
