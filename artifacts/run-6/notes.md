# Proof notes — run-6 (step 6c, layer 3: variety by place)

## What was run
- `node proof-places.mjs <repo> /tmp/td-proof-places`: places,
  obstacles, mound split, frame rate, all real input. 0 errors.
- `node bot-comp.mjs <repo> /tmp/td-bot-comp2`: competent mixed
  bot, all 8 attacks. 0 errors.
- `node bot-one-tactic.mjs <repo> /tmp/td-bot-tactic`: Dart-only
  bot, all 8 attacks. 0 errors.
- Screenshots at 1280x720 and 390x844, looked at.

## Places (segment 06)
- Moss Garden (attacks 1-4): dark green ground, pink flowers,
  mushroom-ring obstacles at (10,2), (6,3), (4,5).
- Ember Hollow (attacks 5-8): dark ember-plum ground, glowing
  ember dots, ember-crack obstacles at (6,2), (10,3), (8,5).
- Obstacles block building in their own place only, verified both
  ways (a place-1 obstacle cell is buildable in place 2 and back).
- Place change at attack 5: palette shifts, 20 embers burst from
  the lantern, a gold ring swells out, in play, no cut.
- Frame rate with the largest group on screen (22 pests): 60.0 fps.
- Music rows are on hold in design/places.md: no audio until the
  owner says so.

## Enemies (segment 05)
- Four types, one job each, no two alike (design/enemies.md).
  Scuttler floods, Bulwark soaks focus fire, Skitter outruns,
  Mound splits into 2 skitters where it dies — same place only
  (a Hollow mound never spawns a Garden scuttler).
- All four are nameable from silhouette at phone size
  (all-types-mobile.png): red beetle, grey slug, amber mite,
  charred boulder.
- Mound split verified: killing a mound spawns skitter,skitter.
- Spawn hooks: `TD.setState('spawn-<type>')`, `'spawn-pair-1'`,
  `'spawn-pair-2'`, `'place-1'`, `'place-2'`.

## One tactic loses (segment 05 done check)
- Dart-only bot: 263 s, FAILED at attack 8, cleared 4, 110 kills,
  0 flames, 10 towers. One tactic for everything loses to the
  written pairs.
- Competent mixed bot: 237 s, WON attack 8, cleared 4, 119 kills,
  512 gold, 9 flames, 12 towers, longest stall 8 s. The mix wins.

## Tuning (all in js/data.js, the table, not the code)
Final table: Dart 60 gold / 12 dmg / 2.5 per s; Cannon 100 / 36
dmg / 0.7 per s / splash 1.4 cells; Frost 75 / 4 dmg / slow 0.45
for 2.0 s. Scuttler 30 hp, Bulwark 120, Skitter 70 hp at 2.3
cells/s, Mound 240. hp scale 0.25. Waves [5,0],[7,1],[8,2],[9,3],
[10,3],[11,4],[12,3],[14,6]. Starting gold 160, 20 flames.
- The Dart was first nerfed to 10 damage and the bulwark raised
  to 150: the Dart-only bot lost, but the competent bot fell to
  failing at attack 6 — the early game broke. Dart went back to
  12, bulwark to 120, and the punishment moved to the Hollow pair
  (skitter 45 -> 70 hp, 2.1 -> 2.3 speed).
- The competent bot's own build order was part of the problem
  (Frost third, before a second Dart). Fixed to economy first;
  it went from failing at attack 7 to reaching attack 8.
- Cannon splash 0.9 -> 1.4 and Frost slow 0.6 -> 0.45 are what
  let the mix win while the single tactic still loses.

## Bug found and fixed in this step
- `spawnGap` was lost from js/data.js when the obstacles table
  was added, so after the first pest spawned, `game.spawnT`
  became NaN and no more pests ever spawned: the Dart-only bot
  sat in attack 1 for 422 s with 1 kill. Restored (0.9 s) and
  verified the queue drains (5 scuttlers on screen, spawnT 0.9).
  The step-4 bot (bot.mjs) never caught it because it ran before
  the edit; the layer-3 proofs spawn pests directly.
