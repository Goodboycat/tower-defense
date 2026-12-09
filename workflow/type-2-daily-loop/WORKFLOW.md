# Type 2: daily-loop game

For games played in short sessions with a reason to come back: arcade, puzzle, idle, runner, merge, tower defense, most Android games.
Most one-line prompts land here. Default bar: Small.

The shaping rule: **the 30-second loop must be fun with nothing around it.** Menus, currencies, upgrades and daily rewards cannot fix a dull loop.
They are added one layer at a time, and each layer earns its place with a number.

## Fixed first

1. The loop contract (in `design/brief.md`, from `../shared/vague-prompt.md`).
2. The hook ladder (`templates/HOOK_LADDER.md` -> `design/HOOK_LADDER.md`).

## Steps

Each step is one commit with proof (`../shared/proof-loop.md`) and an update of `GAME_STATE.md`.

**0. Route and brief.** Four router lines, `design/brief.md`, stack from `../shared/stack-picker.md`. No interview.

**1. Hook ladder.** Fill the four rungs: loop, session, day, week. Each has one reason to continue and one number that proves it.
At Small bar only the loop and session rungs are built; day and week are written down and left for later.

**2. The loop, with no menus.** The page opens straight into play: one verb, one pressure, one way to fail, instant restart, by touch and by keyboard.
Add the seeded random, test hooks and diagnostics of the proof loop. Use segments `01-core-loop` and `02-controls-camera` in `../type-3-gdd-segments/`.

**3. Make it feel good.** Segment `03-game-feel`: response on every input, on every hit, on failure, before anything else is added.

**4. Check the loop is fun.** Run the fun checks of the proof loop. No bot playtest here: the bot playtest is the last thing, after all tasks (step 8). A failed fun check changes the loop; no layer covers it.

**5. Show the user.** Reply with the build and five lines on the guesses. Keep going unless they object.

**6. Add layers.** Follow `layers.md`, one layer per step, in its order. Stop at the layer the bar asks for.

**7. Raise to the bar.** Polished: segments `08-visual-look`, `13-audio`, `14-ui-hud-menus`, `15-onboarding-difficulty`.
Premium: also the visual scorecard of `08`, and `09-vfx-animation`.

**8. Release check.** A bot playtest of several minutes — the last thing, after all tasks — then `17-performance-release`.
For a phone app, the research names Expo skills, read by headings only (`../REPOS.md`).

## Splitting across chats

Steps 0 to 5 fit one chat; after that, one layer per chat. Under "Steps" in `GAME_STATE.md`, only the current layer is expanded.

## Stop and rework if

- The player can progress without using the main verb.
- A new layer makes the loop easier and not more interesting.
- The return reason is a reward for showing up, with nothing to do with play.
- The game asks the player to wait or pay before the loop has been fun for one session.
- Restart after failing takes more than two seconds, death animation and end screen included.
- The only reward is a high score: nothing is kept, levelled or unlocked between runs.
- The game starts over: something the player earned is gone after closing the page.
- The currency has one kind of thing to buy, or nothing left to buy after ten minutes; progress pays nothing.
- A run goes more than 12 seconds without a new obstacle, an obstacle comes twice in one run (before a death),
  or no table of obstacles is sized to the planned play time.
- Words pop up over the play for a level up or a new thing.
- The shop shows stats or powers in the same window as skins.
- The UI could be moved to another game unchanged (it is not made of the hero's material).
- The menu is a page before the game and not its first scene, or the start cuts to play instead of running into it.
- Fifteen seconds pass with nothing new, the end panel appears without a death animation, a shape has no outline,
  or anything appears, stands or leaves without an animation.

## Where the ideas come from

- Loop contract, 5-30 second and 1-5 minute lines, fun checks, bot playtest: threejs-game-skills.
- No code before a plan; never gate the core loop: game-creator.
- Seven-feature cap, live-ops team order, economy and difficulty templates: Claude-Code-Game-Studios.
- One system at a time, checked in a browser before the next: Html5-Gamedev-Skill (README only).
- The hook ladder and the rework rules are this project's own, not yet run on a real game.

