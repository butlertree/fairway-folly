# Course experience audit — November 28, 2026

## Changes
- Removed strategy notes at Chris’s request. A brief factual full-shot recap reports carry, total distance and final lie when the next full shot is ready.
- Grouped club selection and swing controls into a phone-friendly stack to prevent overlapping instructions.
- Fixed the input surface when transitioning to putting: the full-course terrain picker no longer remains attached to the mini-green.
- Added a screen-space finger target for the ball, including zoomed-out views.
- Extended foreground bank cutaways along the camera-to-ball sightline. Collision geometry stays intact.
- Blocked full swings while paused or input-locked.

## Verification
261 automated tests pass, and the production build and release gates pass. New tests check all 18 holes with all four pin sets, near/far approach rewards, valid tap-ins, locked input, shot measurements and touch pickup. Existing audits checked 32,942 navigable green-grid positions, 26,981 moving-gate phase positions, 892 edge rests, 1,001 simulated escapes and 1,150 bunker recovery lies.

All 18 putting greens were visually reviewed using central-far previews. Actual desktop putting, phone-sized putting on Hole 18 and a phone-sized full shot on Hole 1 were exercised. This is not a manual completion of 18 full holes. A 375 × 667 browser viewport is not a physical iPhone endurance test. Live multiplayer was not played end to end in this pass.

## Hole-by-hole assessment
| Hole | Green review and next opportunity |
|---|---|
| 1 | Windmill provides a clear timing challenge. Keep the opening and ball readable from close lies. |
| 2 | Raised terrain gives pace a meaningful role; preserve it as a contrast to moving obstacles. |
| 3 | Bridge crossing has a recognizable identity. Keep water and bridge contact visually aligned. |
| 4 | Sweeper and stone bank offer alternative routes; avoid extra explanatory UI. |
| 5 | Moving gates provide timing variety. Test repeat visits for whether timing remains enjoyable. |
| 6 | Foreground bank obscured part of the ball; expanded cutaway improves visibility. |
| 7 | Small banks and pedestal boulders feel similar to Hole 8; a more distinct bank-shot route is a future improvement. |
| 8 | Similar oval layout to Hole 7. Differentiate through route geometry rather than added decorations. |
| 9 | Spiral flower banks have a strong identity and readable banking surfaces. |
| 10 | Four stone gates give several approach-dependent routes. Preserve close-approach rewards. |
| 11 | Blocking stone banks create purposeful choices rather than isolated decoration. |
| 12 | Root/stone banks offer multiple routes; retain sufficient space to recover near obstacles. |
| 13 | Terraces and flower pots create pace changes. Better slope readability on phones is worth prioritizing. |
| 14 | Terrain-led putting provides welcome pacing variety; make the break readable without coaching notes. |
| 15 | Cedar banks fit the course aesthetic and create angled routes. |
| 16 | Hollow and boulders reward pace and banking; protect sightlines on low lies. |
| 17 | Saddle and stumps distinguish the green; keep stump silhouettes natural and collisions predictable. |
| 18 | Three cedar banks make a recognizable finish. Phone-sized pull-to-putt successfully registered a stroke. |

## Product priorities
1. Complete a real iPhone round, including Hole 3 → 4, Safari background/resume and network interruptions. Reliability is more valuable than further scenery until the reported white screen is resolved on-device.
2. Keep the connection between approach quality and putting difficulty: accurate approaches must retain their earned short putts. Automated checks now cover that connection throughout the course.
3. Improve slope readability before adding more objects. Holes 7 and 8 are the clearest candidates for distinct route geometry.
4. Evaluate the existing quick-three, daily challenge and friend leaderboard with a small player group. Measure completion and voluntary replay before expanding features.

The production bundle still triggers a size warning. Smooth performance and crash recovery on a physical phone remain unverified by this audit.
