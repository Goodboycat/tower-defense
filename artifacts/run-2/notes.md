# Proof notes — run-2 (step 3, game feel)

## What was run
`node proof-feel.mjs <repo> /tmp/td-proof-step3`, Playwright Chromium,
desktop 1280x720, real input. Frame sequences for the chosen moments:
tower squash, cannon hit, leak shake, win burst, reduced motion.

## What was seen
- Tower squash, peak frame: the firing tower is visibly squashed;
  300 ms later it is back to full height (end frame).
- Cannon hit, peak frame: the orange boom circle over the struck
  pest, the pest flashing white, a second pest hurt beside it.
  The dirt path now shows the second tone (speckles) — the run-1
  nit is fixed.
- Leak shake: with one flame left, a pest reaching the lantern
  shakes the view; the frame shows the shake in progress.
- Death animation, then the fail screen (rule 6): the lantern
  crumbles first, the end screen arrives after.
- Win burst: a gold ring swells from the lantern with pop
  particles, then the win screen. (Captured with the state hook;
  a real win is proven by the bot in step 4.)
- Reduced motion: with the setting on, a leak leaves shake at 0.
- Console/page errors: 0.

## Segment 03 done checks
- Each chosen moment has a frame sequence (start, peak, end)
  captured and looked at: squash peak + end, boom peak, shake,
  fail, win.
- With sound off and effects on, a hit still reads as a hit in a
  still frame: yes, white flash + boom circle.
- Effects never hide the player or the next threat: the boom and
  ring are small and brief; the next pests stay visible.
- Shake and flash can be reduced in settings: yes, verified.
- Small events get small responses; the biggest response belongs
  to the win: yes, ring + 14 pops + overlay.

## Fixes made during this step
- Restart now hides overlays (the win overlay blocked the sign
  after a hook restart).
- Dirt path gained a second tone (speckles), fixing a run-1 nit.

## What could not be run
- Sound on every action (segment 03 step 7): out of scope,
  sound is on hold by the owner.
