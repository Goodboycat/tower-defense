# Proof notes — run-7 (step 7, raise to the bar)

## What was done
A rule-by-rule audit of all 20 game rules against the build, then
the fixes the Small bar asks for. Proof is the re-run of
`proof-shop.mjs` (all real input, 0 errors) plus the screenshots.

## Fixes made in this step
- Rule 10: what changes play and what changes looks now sit in
  separate windows — Shop (tower strength + the keep) and Looks
  (skins only), each with its own HUD icon (bag, palette).
- Rule 13: every shop row now has the icon beside the words
  (tower drawings, coin, flame, skin swatches).
- Rule 8: panels no longer pop in — a 0.25 s fade-and-settle
  animation on every overlay.
- Files rule: art.js, main.js and ui.js had grown past 10 kB.
  Split into js/actors.js (obstacles, enemies), js/boot.js (input
  wiring, frame loop) and js/shop-ui.js (shop windows). Every js
  file is now under 300 lines and 10 kB (largest: art.js 145
  lines / 6,440 bytes; main.js 208 / 7,907).

## Rule audit (honest)
- Met: 1 (kept coins, best, next unlock on the run-end screen),
  2 (wood + brass panels), 3 (garden is the first scene), 4 (2 s
  sweep, 0.8 s on later runs), 6 (0.8 s lantern crumble before
  the end screen), 7 (cartoon, outlines, tones, squash, faces),
  9 (save at every change), 10 (three kinds, growing prices,
  never runs out, separate windows), 12 (settings window, erase
  confirmed twice in the game, settings saved), 13 (44 px icons
  over play, words with icons elsewhere), 15 (no plan words on
  screen), 16 (the place change arrives unannounced), 17 (two
  places, own look/obstacles/encounters, table in
  design/places.md), 18 (obstacle table has motion, timing and
  answer; the two rows differ in motion and timing).
- Partly met: 5 (kills and gold change constantly, a lantern
  lights after each attack, the place changes at attack 5 — but
  no discrete event is scheduled strictly every 10-15 s); 8
  (everything animates; overlays now fade in); 19 (the wow is
  visual — gold ring + ember burst, no cut, nothing can hurt
  during it — the music cue and the silence are out with the
  audio hold).
- Not met at Small bar, recorded, not hidden: 11 (obstacle sets
  of five drawn blind — written for a flyer/runner; this game's
  variety is the difficulty curve and the two places); 14
  (artefacts — Polished layer 5a, out of scope by the recorded
  decision); 20 (music of a place — no audio until the owner
  lifts the hold). Rule 12's sound/music controls are absent
  for the same reason: there is no audio to control.

## Proof
- proof-shop re-run: coins earned from real play 6; Dart +1
  bought for 60 (coins 440); moss skin bought in the Looks
  window for 80 (coins 360); fail screen shows score 20, best
  20, coins 366, next unlock; save survives a reload; erase
  clears it. Screenshots shop-desktop, looks-desktop,
  shop-mobile, looks-mobile, fail-with-score. 0 errors.
