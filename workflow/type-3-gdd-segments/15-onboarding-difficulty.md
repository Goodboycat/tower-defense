# 15 Onboarding and difficulty

## When to use

"Tutorial", "too hard", "too easy", "new players get lost". Called by Type 2 for layer 2.

## Inputs

- The verbs, in the order a new player needs them.
- Your own runs' numbers as they are now: steps to the first point, time to first failure, where runs end.
- Who the game is for. Default: someone who has never seen it and will give it 30 seconds.

## Steps

1. Write the first minute second by second: what the player sees, does and learns.
   The first input happens within about 5 seconds and the first success within about 15.
2. Teach by doing: one verb at a time, each in a safe spot where it is the only way forward. A prompt shows the input and goes away once it is used.
3. The tutorial is guided play, not reading. The game never stops for a text box: no pause, no modal, no page of instructions, no "press to continue".
   - A hint is at most six words or one icon of the input, drawn in the world next to the thing it is about:
     an arrow on the ledge, a pulsing ring on the button, a ghost hand showing the swipe.
   - It shows while the player keeps control and is gone the moment the input is used.
   - If the player does nothing for a few seconds the hint grows or repeats; it never blocks.
   - A player who must read gets bored and looks for Skip: a tutorial that needs a Skip button is too long, so shorten it until it does not.
   - No forced tour of the menus. Returning players are not taught again.
4. Introduce, then test, then combine: the same order as a chapter in Type 1.
5. Draw the difficulty curve you want in `design/difficulty.md`: rising overall, with a dip after each peak. Mark where each new element arrives.
6. Make it harder by combination and timing, not only by speed and count.
7. Put every difficulty number in one data table (speeds, spawn rates, health) keyed by level or time.
8. Failing teaches: the player sees what hit them, and is back in play within two seconds.
9. If players differ a lot, help quietly: ease off slightly after repeated failures at one spot, or offer an assist option in settings.
   Do not punish with a label.
10. Measure with bots at three skill levels (random, simple, competent) and compare where each fails to the curve you drew.
    Change the table, not the code.

## Done checks

- [ ] The first-minute script exists and a fresh-save capture matches it.
- [ ] A bot pressing inputs at random scores at least once within the first minute.
- [ ] A reckless run fails for a reason visible in the frame before the failure.
- [ ] The competent bot lasts clearly longer than the random bot, and the numbers are in the notes.
- [ ] No failure point where all three bots stop (a wall) unless it is the intended end.
- [ ] No teaching step pauses the game or covers the play area, and no hint is longer than six words.
- [ ] A second visit skips the teaching.
- [ ] All difficulty numbers are in one table.

## Repos that help

- threejs-game-skills: bot playtest metrics, fun checks (read in part).
- Claude-Code-Game-Studios: difficulty-curve and player-journey templates (headings read).

The timings in step 1 and the three-bot comparison are this project's own starting guesses.
