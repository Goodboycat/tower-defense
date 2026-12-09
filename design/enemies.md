# Enemies (segment 05)

Small bar: 2 types per place, 4 in all. Every type has one job, and
no two jobs match. Told apart by shape and movement first, colour
second. One attack each: reaching the lantern. The wind-up you can
read is how each one moves.

## Moss Garden (attacks 1-4)

| Type | Job | Movement | Attack | Wind-up | Death | Silhouette |
|---|---|---|---|---|---|---|
| Scuttler | Many small bodies that eat single shots, so the player must spread damage | Waddles along the path, 1.6 cells/s, legs kicking | Walks into the lantern | Waddle and leg-kick speed up as it nears the exit | Pops, +6 gold | Small round red beetle, shell two tones |
| Bulwark | One tough body that walks through chip damage, so the player must focus fire | Lumbers, 0.8 cells/s, slow and steady | Walks into the lantern | Its size and slow pace say it will not die to chip damage | Pops, +14 gold | Wide grey armoured slug, plates across the back |

Pair (scuttler + bulwark): chip damage is wasted on the bulwark
and focus fire is wasted on the scuttlers. One tactic for
everything loses to this pair: a Dart-only build cannot chew
through the bulwarks in time.

## Ember Hollow (attacks 5-8)

| Type | Job | Movement | Attack | Wind-up | Death | Silhouette |
|---|---|---|---|---|---|---|
| Skitter | Too fast to kill twice, so the player must cover the path's end | Darts, 2.1 cells/s, with a fading trail behind it | Walks into the lantern | The trail and the darting wobble say it is fast before it arrives | Pops, +9 gold | Small amber mite, long legs, big eyes |
| Mound | Splits where it dies, so the player must keep damage in reserve | Rolls slowly, 0.6 cells/s, rumbling | Walks into the lantern | The slow rumble and the ember cracks say it is heavy | Splits into 2 skitters where it dies, +22 gold | Big charred boulder, ember cracks, worried eyes |

Pair (skitter + mound): the mound walks in slowly and, when it
dies, two fast skitters burst out near the exit. Killing the mound
late in the path floods the lantern. The answer is to kill it early
or to hold a tower near the exit.

## Rules
- Spawn gap 0.9 s caps how many are on the path at once; the rest
  wait in the queue. A crowd stays readable.
- Pests never get stuck: they follow the waypoints, and the bot
  playtests show no pest standing still while approaching.
- State machine per pest: approach -> hurt (flash) -> dead; the
  mound splits on death. Kept in data where possible (js/data.js).
- Test hooks: `TD.setState('spawn-scuttler')` and the rest spawn one
  type alone; `'spawn-pair-1'` and `'spawn-pair-2'` spawn the
  written pairs.
