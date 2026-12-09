# Places (segment 06, rule 17)

Two places. Each has its own look, its own obstacles, its own
enemies — none shared. The place changes in play with no cut at
attack 5: the palette shifts, embers burst from the lantern, and a
gold ring swells out. Nothing can hurt the player during the change:
it runs between attacks, in the breather.

## Place table

| Place | Look (background, land, structures) | Obstacles (its own, none shared) | Music (key, tempo, lead) | Wow on entering |
|---|---|---|---|---|
| Moss Garden (attacks 1-4) | Dark green garden, lighter moss patches, pink flowers, grey stones, dirt path | Mushroom rings | On hold: no audio until the owner says so | The garden is the first scene: Ember by his lantern, the view sweeps from the lantern to the path start (2 s) |
| Ember Hollow (attacks 5-8) | Dark ember-plum ground, charred patches, glowing ember dots, charred dirt path | Ember cracks | On hold: no audio until the owner says so | Palette shifts, 20 embers burst from the lantern, a gold ring swells out; the view lasts about 2 s and nothing attacks during it |

## Obstacle table

| Obstacle | Place | Motion | Timing | Answer asked |
|---|---|---|---|---|
| Mushroom ring | Moss Garden | Sways gently (bob) | Steady, 2 s | Build the kill-zone somewhere else: the ringed cell cannot hold a tower |
| Ember crack | Ember Hollow | Glows, pulsing | Steady, 3 s pulse | Build the kill-zone somewhere else: the cracked cell cannot hold a tower |

No two rows share motion, timing and answer: the ring sways and
the crack pulses; both deny a cell, but in different places, so no
build spot is denied twice. A tower already standing on a cell that
becomes an obstacle when the place changes stays standing —
obstacles only block new building.

## Level plan (segment 06 steps 1-2)
- One idea per place, one sentence: Moss Garden teaches the loop
  (build, first kill, first bulwark); Ember Hollow twists it (fast
  pests that split, and a place that changes under the player).
- The goal is shown from the start: the lantern at the path exit,
  lit, with Ember standing beside it.
- Rest before each hard part: a 4 s breather between attacks, and
  the sign to start now.
- The same seed gives the same garden (seeded decor, js/main.js).
- A retry puts the player back at the title in one tap, back in
  play in under 2 s.
