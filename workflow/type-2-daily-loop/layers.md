# Layers around the loop

Add these in order, one per step, one per chat if the chat is short. Each layer has a number that must move before the next layer starts.
A layer whose number does not move is removed or changed, never covered by another.

A layer never gates the loop: the player always starts a run in one tap.

| # | Layer | Adds | Rung | Number that proves it | Segment | Bar |
|---|---|---|---|---|---|---|
| 0 | Loop | verb, pressure, fail, instant restart | Loop | restarts within 3 s of failing | `01`, `02`, `03` | all |
| 1 | Score and best | a number to beat, shown on the fail screen | Loop | runs per session | `14` | all |
| 2 | Difficulty curve | the run gets harder by combination | Session | median run length rises with practice, and a first run lasts 20 s or more | `15` | all |
| 3 | Variety | new obstacle, enemy or piece types unlocked by play | Session | share of runs that reach the second type | `05`, `06` | all |
| 4 | In-run choices | pick 1 of 3 upgrades, a risk line, a bank-or-push moment | Session | no single choice picked more than about 60% of the time | `10` | Polished |
| 5 | Between-run progress | a currency and permanent unlocks that open new ways to play | Session | session length; and a fresh save can still win | `10` | Polished |
| 5a | Artefacts | at each new set of progress, an item kept for ever (note below) | Session, Week | share of runs with one worn; inputs or route differ per artefact | `10` | Polished |
| 6 | Goals | three short missions that ask the player to play differently | Session, Day | share of sessions that finish a mission | `16` | Polished |
| 7 | Daily | a shared daily seed or daily challenge, with a streak | Day | second-day return (needs players) | `16` | Polished |
| 8 | Collection | things to complete over days, each changes play a little | Week | day-7 activity (needs players) | `10`, `16` | Premium |
| 9 | Weekly change | a rule change or event that rotates | Week | day-7 activity (needs players) | `16` | Premium |
| 10 | Social proof | share a result, ghost of a friend's run, a local ladder | Day, Week | shares per session | `16` | Premium |

An artefact (5a) changes how the game is played, is never bought, is not in the shop, and is worn by choice.

Small bar stops after layer 3, Polished after layer 7, Premium at 10.
The user's words pull a later layer forward: "with daily challenges" builds layer 7 right after layer 3.

## Places of layer 3 (game rules 17 to 20)

Layer 3 unlocks variety by place. Before its code, `design/places.md` holds these two tables, built as segment `06-level-design` says:

| Place | Look | Obstacles | Music | Wow on entering |
|---|---|---|---|---|
| one row per place | background, land, structures | its own, none shared | key, tempo, lead: unlike every other row | the view, a cue of its length, 2 to 4 s of quiet |

| Obstacle | Place | Motion | Timing | Answer asked |
|---|---|---|---|---|
| one row per obstacle | where it lives | how it moves | when it acts | what the player must do: no two rows alike |

A run reaches a new place by play alone, with no cut; the number of layer 3 counts runs that reach the second place.

## Adding one layer

1. Write the layer's row from `design/HOOK_LADDER.md` into `GAME_STATE.md` as the current step.
2. Record the number before the change (bot playtest plus your own runs).
3. Build the smallest version. Use the segment named in the table.
4. Add a test hook state for it (for example `shop-open`, `daily-start`).
5. Run the proof loop. Capture the new screen and active play on 1280x720 and 390x844.
6. Record the number after. Write both to `artifacts/<run-id>/notes.md`.
7. Run the fun checks on the loop again. A layer that broke the loop is reverted.
8. Commit, push, tick the rung in the hook ladder if it now passes.

## Rules for the money and waiting layers

They are outside the default order: build them only when the user asks.

- Ads, purchases, energy timers and loot boxes are the owner's decision, and the laws on them differ by country and by the player's age.
  Say so when asked, and never add them unasked.
- When asked for: never before the first full session, never between failing and restarting, and the game stays winnable without paying.

## Numbers without players

The bot and your own play measure layers 0 to 6: say which. Layers 7 to 10 need real players over days: write "not measured" until they exist.

## Where the ideas come from

- Never gate the core loop; gateable features: game-creator.
- Economy, difficulty-curve and live-ops templates: Claude-Code-Game-Studios (headings read).
- Bot playtest metrics: threejs-game-skills.
- The layer order, the stop points and the pass numbers are this project's own: starting guesses, not yet checked on a real game.

