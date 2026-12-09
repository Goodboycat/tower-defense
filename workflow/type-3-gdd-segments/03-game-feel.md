# 03 Game feel

## When to use

The game works and feels flat: "juice", "impact", "make it feel better". Type 1 calls this in its grey room; Type 2 at its step 3.

## Inputs

- A loop that already works (segment 01) with responsive controls (segment 02). Feel cannot fix a broken loop.
- The three or four moments that matter most: usually the main action, a hit, a pickup, a failure.

## Steps

Work in this order, checking each item before the next, and stop when the bar is met.

1. **Timing first.** The main verb shows a response within about 100 ms, ideally on the same frame. Fix this before any effect.
2. **Motion curves.** Quick start, soft stop. Nothing important moves at constant speed.
3. **Squash, stretch and anticipation** on the player and on anything hit.
4. **Hit response.** A brief freeze of a few frames on a strong hit, a flash on the thing hit, a knock-back.
5. **Camera response.** A small, short shake or kick in the direction of the hit. Scale it to the event.
6. **Particles and trails** that show direction and force.
7. **Sound on every action** (segment 13), with small pitch variation so repeats do not grate.
8. **Failure and success moments** get the biggest response in the game.
9. Each effect has one tuning value, in a debug panel that adjusts it while playing.
10. A setting reduces shake and flashes, and the system's reduced-motion setting is respected.

## Done checks

- [ ] Each of the chosen moments has a frame sequence (start, peak, end) captured and looked at.
- [ ] With sound off and effects on, a hit still reads as a hit in a still frame.
- [ ] Effects never hide the player or the next threat (check the peak frame on the phone size).
- [ ] Frame rate at the peak of the busiest moment is not lower than before the change.
- [ ] Shake and flash can be reduced in settings.
- [ ] Small events get small responses; the biggest response belongs to the biggest event.

## Repos that help

- threejs-game-skills: game-feel order of operations, 5-beat effect timing (read in part).
- LottieFiles motion-design-skill: duration table, easing choice, weight classes (headings read).
- emilkowalski/skills: animate, choreograph, animation-performance (headings read).
- pixelfx: search the effect catalogue before writing a new one (read in depth).

The order of threejs-game-skills (`game-feel.md`, first part read) is five layers:
input latency (a visible response within about 100 ms), response curves, contact feedback, camera, audio-visual sync.
Its rule: feedback makes the game state clearer and never hides the next decision.
The ten steps keep that order and split it further; the split, the debug panel and the settings step are this project's own.

