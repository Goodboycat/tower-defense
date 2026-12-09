# Proof notes — run-1 (step 2, the loop)

## What was run
`node proof.mjs <repo> /tmp/td-proof-step2`, Playwright Chromium.
Desktop 1280x720 and mobile 390x844, real mouse/keyboard input only
(no internal calls except the one-flame setup for the fail test).

## What was seen
- Desktop first scene: the garden opens straight into play (rule 3):
  S-shaped dirt path with a dark outline, grass patches, flowers,
  stones, Ember by the glowing lantern at the exit. HUD is icons
  only: coin 150, flame 20, pause and gear icons. Tower buttons are
  wood with faces and costs. Canvas: 61 colours, not blank.
- Real input places a Dart (towers 0→1, gold 150→100). The sign
  starts the opening sweep; attack 1 starts playing. After 9 s:
  4 kills, gold 124, flames 20. Keyboard "2" picks Cannon and a
  second tower builds (towers 2, gold 24).
- Fail: with one flame left, a leak ends the run (state over).
  Restart with R: 308 ms, back at the title with 20 flames and
  150 gold. Under two seconds (segment 01 done check).
- Mobile: Frost builds (towers 1, gold 75), attack 1 runs, layout
  fits, buttons wrap cleanly, nothing covers the path.
- Console/page/request errors: 0.

## Loop-contract done checks (segment 01)
- Bot scores at least once: yes, 4 kills in attack 1.
- Reckless run fails: yes, leak ends the run.
- Restart under two seconds: yes, 308 ms.
- Main verb cannot be skipped: not yet measured (bot playtest, step 4).

## What could not be run
- Nothing. Every capture listed was taken and looked at:
  desktop-first-scene, desktop-play, desktop-fail,
  mobile-first-scene, mobile-play.

## Known nits (looked at, not yet fixed)
- The dirt path is one flat tone; a second tone would read better.
- The Dart tower's face is small at play size.
