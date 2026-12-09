# Proof notes — run-5 (step 6b, layer 2: difficulty curve)

## What was run
- `node bot-curve.mjs <repo> /tmp/td-bot-curve`: three bots to
  their end states, all real input, about 11 minutes.
- `node bot-comp.mjs <repo> /tmp/td-bot-comp`: competent bot only,
  after the table change, about 5.5 minutes.
- `node proof-teach.mjs <repo> /tmp/td-proof-teach`: teaching order
  and quiet help, all real input.
- Console/page errors: 0 in all three.

## Numbers (segment 15 step 10)
- No-build: 104 s, failed at attack 3, 0 kills, 0 flames.
- Random: 335 s, failed at attack 8, cleared 4, 79 kills, 0 flames,
  2 towers.
- Competent, hp scale 0.18: 224 s, WON, cleared 7, 99 kills,
  211 gold, 19 flames, 10 towers, first kill 10 s, longest stall 0 s.
  Too easy — the table was changed, not the code: hp scale 0.18 ->
  0.25, attacks 7-8 grown to [13,5] and [15,7].
- Competent, hp scale 0.25: 335 s, WON, cleared 4 (leaked in 4),
  85 kills, 246 gold, 2 flames, 8 towers, first kill 6 s, longest
  stall 38 s. The win was close.
- The 38 s stall is a late attack with no kill for 38 s (high-hp
  bulwarks being chipped). The bot only builds between attacks; a
  player can build mid-attack and spend the 246 gold it ended with.
  Recorded as a known problem for the release check.

## Teaching (segment 15 steps 2-3)
- First visit: sign hint hidden, brass ring pulsing on the cell at
  the first bend, six words in the world: "Tap a tower, then a
  square". Screenshots teach-first.png, teach-after-build.png.
- After the first tower: ring and words gone, "Tap the sign to
  begin" appears, save.taught true.
- Returning player (reload): no hints at all.
- Quiet help: after two fails at attack 1, an attack-1 scuttler
  spawns with 27 hp instead of 30 (30 x 0.9).

## Segment 15 done checks
- First-minute script exists (design/difficulty.md) and the
  fresh-save capture matches it (teach-first.png).
- Random bot scores in the first minute (1 kill in 5 s, run-3;
  79 kills here).
- A reckless run fails for a visible reason (leak shake, flame
  loss, lantern crumble before the end screen).
- Competent clears clearly more than random and wins where random
  fails.
- No common wall: bots stop at attacks 3, 8, and the win.
- No teaching step pauses the game or covers the play area; no hint
  is longer than six words (6 and 5).
- A second visit skips the teaching (verified by reload).
- All difficulty numbers are in one table (js/data.js).
