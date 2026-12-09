# Difficulty (segment 15)

## The first minute, second by second
- 0 s: the garden is the first scene. Ember stands by his lantern.
  A brass ring pulses on a cell at the first bend, with six words
  beside it: "Tap a tower, then a square". No modal, no text box.
- ~2 s: the player taps a tower, then the ringed cell. The tower
  pops up, the ring and the words are gone. "Tap the sign to begin"
  appears below the garden.
- ~4 s: the sign is tapped. The view sweeps from the lantern to the
  path start (2 s, 0.8 s on later runs).
- ~6 s: the first pest spawns; the first kill lands about 6-10 s
  after the sign tap (measured 6 s in run-3, 10 s in run-5, 6 s in
  the re-run). The first success is inside 15 s of the first input.
- ~15 s: gold is growing from kills; the player builds a second
  tower at a bend while the first attack is still coming.
- ~40 s: attack 1 ends, a lantern lights, 4 s breather, the sign is
  tapped for attack 2.
- ~60 s: attack 2 is underway and the first Bulwark arrives.

A returning player sees none of this: save.taught skips both hints
and the opening is 0.8 s.

## The curve (all numbers live in js/data.js, one table)
Rising overall, with a dip after each peak. hp scale is 0.25 per
attack on top of attack 1 (raised from 0.18 after the competent bot
won the 0.18 curve with 19 of 20 flames left; the re-run at 0.25
ended with 2 flames left, so the end is now genuinely hard).

| Attack | Pests | New element | Shape |
|---|---|---|---|
| 1 | 5 scuttlers | build, first kill | gentle start |
| 2 | 7 scuttlers, 1 bulwark | first Bulwark (tough) | first peak |
| 3 | 8 scuttlers, 2 bulwarks | combination grows | rising |
| 4 | 9 scuttlers, 3 bulwarks | most bulwarks in Moss Garden | peak |
| 5 | 10 scuttlers, 3 bulwarks | dip: same bulwarks, +1 scuttler; place changes to Ember Hollow (new types land in layer 3) | dip |
| 6 | 11 scuttlers, 4 bulwarks | bulwarks return | rising |
| 7 | 13 scuttlers, 5 bulwarks | combination at its widest | rising |
| 8 | 15 scuttlers, 7 bulwarks | final peak, most pests | peak |

Harder by combination and timing (bulwarks mixed in, spawn gap
0.9 s), not only by speed and count. Pests get tougher with the
hp scale, but the mix is what changes the answer: Frost matters
more once bulwarks arrive, Cannon once the pack is dense.

## Failing teaches
A leak shakes the view, costs a visible flame, and Ember flinches;
the lantern crumbles for 0.8 s before the end screen. Restart is
one tap, back in play in under 2 s. The end screen shows the score,
the best, the coins kept, and how near the next unlock is.

## Quiet help (segment 15 step 9)
After failing the same attack twice, its pests are 10% weaker.
No label, no punishment, nothing said on screen. Clearing that
attack clears the streak. Stored in the save as failStreak.

## Bot measurement (run-5, three bots to their end states)
- No-build bot: 104 s, failed at attack 3, 0 kills, 0 flames.
  Ignoring the verb fails early, as the curve wants.
- Random bot: 335 s, failed at attack 8, cleared 4 attacks, 79
  kills, 0 flames, 2 towers. A naive player gets halfway, then the
  late curve stops them.
- Competent bot, first run (hp scale 0.18): 224 s, WON attack 8,
  cleared 7, 99 kills, 211 gold, 19 flames, 10 towers, first kill
  at 10 s, longest stall 0 s. Too easy: the end was never in doubt.
  The table was changed, not the code (hp scale 0.18 -> 0.25,
  attacks 7-8 grown to [13,5] and [15,7]).
- Competent bot, re-run (hp scale 0.25): 335 s, WON attack 8,
  cleared 4 (leaked in 4 attacks), 85 kills, 246 gold, 2 flames,
  8 towers, first kill at 6 s, longest stall 38 s. The win was
  close: 2 flames left. The 38 s stall is a late attack where no
  kill landed for 38 s (high-hp bulwarks, towers chipping); the bot
  only builds between attacks, while a player can build mid-attack
  and spend the 246 gold it ended with. Recorded as a known problem
  to re-check at the release check.
- No failure point where all three bots stop: they stop at attacks
  3, 8, and the win. No common wall.
- The competent bot clears clearly more than the random bot (7, then
  4 no-leak attacks, vs 4) and wins where the random bot fails.
