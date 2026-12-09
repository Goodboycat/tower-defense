# Proof notes — run-3 (step 4, fun check)

## What was run
`node bot.mjs <repo> /tmp/td-bot-step4`, Playwright Chromium,
three bots, all real input. Total about 4 minutes.

## Numbers (bot playtest, proof-loop)
- No-build bot: 104 s, state over, kills 0, flames 0.
  The loop does not play itself: ignoring the main verb fails.
- Random bot: scored in 5 s, 1 kill, 2 towers built.
  A naive player finds the objective within the first minute.
- Competent bot: 114 s, attacks cleared 4, kills 35, gold 133,
  flames 20, towers 4, first kill at 6 s, longest stall 6 s,
  frames 5264. The loop survived; no stall over 12 s.
- Console/page errors: 0.

## Fun checks (proof-loop, all seven)
- The first 30 seconds hold no real decision: NO. The first
  decision (which tower, where) happens before the first attack.
- The player progresses while ignoring the main mechanic: NO.
  The no-build bot scored 0 and failed.
- The objective is unclear without reading the code: NO. The
  random bot scored in 5 s; pests walk the path to the lantern.
- Failure comes before the player can tell why: NO. A leak
  shakes the view, costs a visible flame, and the lantern
  crumbles before the end screen.
- Harder means more things, not better combinations: NO. Attack
  2 mixes in the first Bulwark; later attacks mix both types.
- Rewards change nothing in strategy, score or feel: NO. Gold
  buys towers; the competent bot's build changed as gold grew.
- The space is decoration and shapes no decision: NO (weak).
  The path bends make kill-zones; the competent bot built at
  the bends. Not measured per-spot; kept as a guess.
- Verdict: no fun check is true. The loop stands, unchanged.

## Fix made during this step
- A leaked-through attack lit a lantern in the HUD row: the
  no-build bot "cleared" 2 attacks by leaking everything. Now
  a lantern lights only for an attack survived with no leaks
  (game.leaks, reset per attack). Verified: after attack 1 with
  no towers (5 leaks, flames 20→15), attacksCleared is 0.

## What could not be run
- Nothing. All three bots ran to their end states.
