# The proof loop

Nothing works until the agent has played it in a real browser and looked at the pictures.

## Bug fixing

Open the game with Playwright, reproduce the fault, screenshot, read the console, change the code; repeat until both are clean.

## Proof for every step

1. Build and start the game. Capture console errors, page errors and failed requests.
2. Check the canvas is neither blank nor one flat colour.
3. Drive the changed thing with real input (keys, mouse, touch), never internal calls.
4. Screenshot active play, not the title, at each target size. Default: 1280x720 and 390x844.
5. Look at each screenshot and say what it shows; an unopened file proves nothing.
6. For anything that moves, capture a frame sequence and check the start, the peak and the end.
7. Write what was run and seen to `artifacts/<run-id>/notes.md`, including what could not be run.

## What the game must expose

Add these in the first step, so every later step can be checked (pattern from threejs-game-skills).

- A seeded random generator carrying all gameplay randomness, so a run repeats.
- A test hook on `window`: `seed(n)`, `setState(name)` (for example `boss-phase-2`, `shop-open`), `pause(true|false)`.
- A diagnostics object on `window`, updated every frame: frame count, score or objective progress, won/lost flag, player position.

A hook jump serves screenshots only. Prove separately that real input reaches the state, or the hook hides broken controls.

## Capture list

Before capturing, list the size-and-state pairs the step needs; capture exactly those and drop none that failed.
A full game needs active play on desktop and mobile, plus fail, late-game and any boss state. A HUD fix needs the affected screen only.

## Bot playtest

Before claiming a game is ready to release, run a scripted player for a few minutes and record:

- frames advanced (the loop survived),
- distance moved under held input (input works),
- score change and the step of the first point (a naive player finds the objective),
- stretches where input gave neither motion nor progress (stuck spots),
- time to first failure on a reckless run (failing works).

A sweep that never scores means the objective is unreachable, unreadable or broken.

## Fun checks

Rework the design if any holds (from threejs-game-skills' genre reference):

- The first 30 seconds hold no real decision.
- The player progresses while ignoring the main mechanic.
- The objective is unclear without reading the code.
- Failure comes before the player can tell why.
- Harder means more things, not better combinations.
- Rewards change nothing in strategy, score or feel.
- The space is decoration and shapes no decision.

