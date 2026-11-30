# Regression and acceptance checklist

Run these tests in a real browser. Syntax validation alone is not sufficient.

## Launch / startup
- [ ] Mac Chrome: course, HUD, ball, and swing controls all render without console error.
- [ ] iPhone/Safari viewport: course renders, no blank canvas, no cropped controls, touch interactions work.
- [ ] Refresh game: starts with strokes = 0, no overlay.
- [ ] Restart at tee and restart after holed-out: strokes = 0, no false victory message or delayed callback.

## Course / camera
- [ ] Initial ball appears at tee; green is visually normal (pin only; no windmill visible before arrival).
- [ ] Full-hole aerial view shows **entire course**, tee and green, hazards and ball marker.
- [ ] Pan/zoom in inspection mode does not change aim, fire a shot or move ball.
- [ ] Back-to-ball puts camera behind current ball, including on shot 2 or after a miss.
- [ ] Camera follows ball during flight, and returns to a useful resting lie view.
- [ ] Shot over the green never leaves only blank background without orientation/return controls.

## Full-shot gameplay
- [ ] Starting swing, setting power, setting accuracy are distinct obvious states.
- [ ] Straight shot near center, substantial hook for left extreme, substantial slice for right extreme.
- [ ] Different club carry distances and power influence result; extreme misses have believable cost.
- [ ] Ball rises, descends, lands, bounces, rolls and stops. Camera tracks, no teleport on arrival.
- [ ] Bounce / roll differ on green, fairway, rough, sand.
- [ ] Green entry requires **final settled ball position** within green, not carry over green.
- [ ] Overhit driver from 100 yards is not accepted as a green shot.
- [ ] Extreme long / lateral miss triggers OB penalty and replay from correct previous lie. Score includes original stroke and penalty.
- [ ] Ball can approach green from behind with a backward club shot.

## Natural putting greens
- [ ] All 18 greens render distinct contours without mini-golf props or collision rails.
- [ ] Four pin sets place cups in separate, fair front/back/left/right locations.
- [ ] Approach and putting views share the same terrain and exact settled ball position.
- [ ] Drag backward previews direction/power; release takes exactly one stroke.
- [ ] Ridges and shelves create break, with gentle areas where balls can rest.
- [ ] Overhit putts cross the fringe into the real course without bouncing off an invisible wall.
- [ ] Hole 14 runoff can reach water and receive the normal penalty/drop treatment.
- [ ] The camera keeps the rolling ball visible and returns to the settled lie.
- [ ] Cup capture and lip behavior use the actual selected pin.
- [ ] Saved rounds preserve strokes and migrate old putting positions safely.

## Quality bar for first milestone
- [ ] User would identify scene as an organic 3D fantasy golf island, not 2D board/Roblox blocks.
- [ ] At least one complete par-4 tee-to-cup path tested manually and/or automated.
- [ ] At least one intentionally terrible swing, one overhit, one OB, one breaking putt, one fringe runoff, and one restart tested.
- [ ] `npm run build` passes; no uncaught errors in console.
- [ ] Results documented honestly: passed / failed / not tested.
