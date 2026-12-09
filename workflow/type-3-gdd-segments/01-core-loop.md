# 01 Core loop

## When to use

The game has no clear thing to do, is boring in the first 30 seconds, or does not exist yet. Type 2 calls this at its step 2.

## Inputs

- The user's words.
- The loop contract line of `design/brief.md`, or written now:
  Player does `<verb>` to achieve `<objective>` while `<pressure>` creates risk; success gives `<reward>`, failure causes `<cost / retry>`.
- Two reference games for the genre.

## Steps

1. Name one verb: where "and" is needed, the one the player does most.
2. Name the pressure: a timer, a chaser, a shrinking space, a limited resource. Without pressure it is a toy.
3. Name the decision the player makes every few seconds, and what a better player does differently.
4. Build it with no menus: the page opens and play starts. Shapes are enough.
5. Failing is clear and restarting instant (under two seconds, one input).
6. Add the seeded random, test hooks and diagnostics of the proof loop.
7. Write what repeats every 5-30 seconds and what changes over 1-5 minutes. Build the second only after the first is fun.
8. Run the fun checks. Change the loop until none is true.

## Done checks

- [ ] The loop contract is one sentence with all five parts filled.
- [ ] Someone who has not read the code names the objective after 10 seconds of a screen recording or frame sequence.
- [ ] The bot playtest scores at least once, and a reckless run fails.
- [ ] Restart takes under two seconds.
- [ ] None of the seven fun checks of the proof loop is true.
- [ ] The main verb cannot be skipped: a run with that input disabled makes no progress.

## Repos that help

- threejs-game-skills: loop contract, fun checks, bot playtest (read in depth).
- Claude-Code-Game-Studios: genre sheets with "break it when" rules (two read in full, the rest by name).
- game-creator: plan before code (read in depth).

