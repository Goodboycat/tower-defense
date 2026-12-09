# GAME_STATE

Type: 2 (daily loop)      Bar: Small
Why: one-line arcade prompt; tower defense is named in the router's Type 2 list; no story words, no quality words that raise the bar

## User's words (verbatim, append only)
- "go to my repo using the token and using my workflows, build a 2D minimalist topdown towerdefense game"
- "Yes. But Yes, but I want you to destroy the current game, the current repo and begin from zero again."

## Decisions (newest last)
- 2026-12-09 Rebuild from zero under the real workflow, after the owner corrected the first build: the first tower-defense was not built by the workflow (it skipped the router, brief, hook ladder, game-feel segment and layers, and broke most of the 20 game rules; its "minimalist overrides rule 7" line was invented). The old repo Goodboycat/tower-defense was deleted (DELETE returned 204, GET then 404) and a fresh public repo of the same name was created.
- 2026-12-09 Router: Type 2, Bar Small. Tower defense is named in the router's Type 2 list; the user's words carry no story words and no bar-raising words. "Minimalist" is a style word, not a bar word and not an exemption from any game rule.
- 2026-12-09 Stack (stack-picker): Plain Canvas, no build step, static host (GitHub Pages). 2D, small, Small bar.
- 2026-12-09 Rules vs layers: Small bar stops layers after layer 3, but the 20 game rules and the Type 2 "stop and rework" list still demand kept currency, save and a shop (rules 1, 9, 10). So a minimal save + kept ember-coins + shop is built as part of the rules, not as Polished layers 5/5a. Artefacts (rule 14, layer 5a) stay out until Polished.
- 2026-12-09 No audio at all: sound is on hold by the owner's standing instruction (skip sfx until he says so). Rules 19/20 music parts and segment 13 are out of scope until he lifts the hold. No demons/devils/hell anywhere; no electric guitar anywhere (moot with no audio).
- 2026-12-09 Hero and material: Ember, a small firefly-keeper, defends his lantern. The game's material is carved emberwood + brass + glow: UI panels are emberwood planks with brass rivets; towers are wooden with faces; enemies are garden pests with faces.
- 2026-12-09 Places (rule 17, layer 3): Moss Garden (waves 1-4) and Ember Hollow (waves 5-8). Each place has its own enemy types, none shared. The place changes in play with no cut at wave 5.
- 2026-12-09 Step 2 fixes found by the proof: building was blocked in the title scene (the first scene must let the player set up, so building is allowed there); the start sign covered the middle of the garden and swallowed taps meant for cells, so it moved below the garden; its pulse ran forever, so Playwright never saw it as stable — it now pulses three times.
- 2026-12-09 Rule 15 (built, not said): the plan word "wave" never appears on screen. Wave progress is shown as lit lantern icons that join the row as attacks are survived — no empty slots, no total, no counts, no words.

## Guesses the user has not confirmed
- Tower costs: Dart 60, Cannon 100, Frost 75 (guessed, from the genre's best-known games). Starting gold 160, so the opening still buys Dart + Cannon exactly.
- Bulwark hp 120 -> 150, mound hp 260 -> 300 in layer 3, for the same reason: one tactic must not beat both written pairs. Then the mixed competent bot failed at attack 6 (mounds at 675 hp soaked everything, 5 towers, 40 kills), so the mix's tools were buffed instead of the Dart: Cannon damage 30 -> 36, Frost slow 1.5 s -> 2.0 s, mound hp 300 -> 240 — and it still failed at attack 6 with 42 kills. The Dart nerf had broken the early game (bulwark kill time up 50%), so Dart went back to 12 damage and bulwark back to 120 hp, and the punishment moved to the Hollow pair instead: skitter hp 45 -> 60, speed 2.1 -> 2.3, so the fast pack is what a Dart-only build cannot hold. That got the competent bot to attack 7 with 9 towers and 76 kills, still failing; attacks 7-8 were then trimmed to [12,4] and [14,6] (fewer pests, fewer splits). The Dart-only bot then won attack 8 with 9 flames while the competent bot still failed at 7 — the bot's own build order was the problem (Frost third, before a second Dart). With the order fixed to economy first (dart, cannon, dart, dart, cannon, frost...), the competent bot reached attack 8 with all 12 towers and 108 kills. The mix's tools were then buffed so the mix beats the single tactic: Cannon splash 0.9 -> 1.2 cells, Frost slow 0.6 -> 0.5 — and the competent bot WON attack 8 with 3 flames left, but the Dart-only bot won too, with 12 flames. So the Dart was priced up (50 -> 60, starting gold 150 -> 160 so the opening still buys Dart + Cannon) and the skitter toughened (hp 60 -> 70): the Dart-only bot then failed at attack 8, but the competent bot fell back to failing at attack 7. Attack 7 was trimmed by one mound, [12,4] -> [12,3], and the mix's tools buffed once more (Cannon splash 1.2 -> 1.4, Frost slow 0.5 -> 0.45): final result, competent bot WON attack 8 with 9 flames, Dart-only bot FAILED at attack 8. One tactic loses; the mix wins.
- 2026-12-09 Layer 3 bug: `spawnGap` was lost from js/data.js when the obstacles table was added, so after the first pest spawned `game.spawnT` became NaN and no more pests ever spawned (a bot sat in attack 1 for 422 s with 1 kill). Restored (0.9 s); queue drains verified.
- 2026-12-09 Layer 3: two places with own palettes, obstacles and enemy types (design/places.md, design/enemies.md). Moss Garden attacks 1-4 (scuttler, bulwark; mushroom rings); Ember Hollow attacks 5-8 (skitter, mound; ember cracks). Mound splits into 2 skitters, never scuttlers. Place change at attack 5 is a palette shift + ember burst + gold ring, in play, no cut.
- 8 attacks, 20 lantern-flames (lives), 150 starting gold (guessed).
- Frost slows to 60% speed for 1.5 s; Cannon splash 0.9 cells (guessed).
- Shop: tower stat upgrades, tower skins, keep upgrades (starting gold, +1 max flame) at growing prices (guessed).
- Enemy types: Scuttler, Bulwark (Moss Garden); Skitter, Mound (Ember Hollow) (guessed).

## Where things are
- Brief: design/brief.md
- Hooks: design/HOOK_LADDER.md
- Places: design/places.md
- Enemies: design/enemies.md
- Difficulty: design/difficulty.md
- Controls: design/controls.md
- Run: open index.html (no build)     URL: https://goodboycat.github.io/tower-defense/
- Proof: artifacts/<run-id>/
- Workflow inputs: workflow/ (shared/, type-2 workflow, type-3 segments used, prompts/, WORK_RULES.md)

## Steps
- [x] 0. Route and brief (this file, design/brief.md, workflow/ copy) (14e5347)
- [x] 1. Hook ladder (design/HOOK_LADDER.md)
- [x] 2. The loop, with no menus (segments 01, 02) (proof run-1)
- [x] 3. Game feel (segment 03) (proof run-2)
- 2026-12-09 Step 4 fix: a leaked-through attack lit a lantern in the HUD row. Now a lantern lights only for an attack survived with no leaks (game.leaks, reset per attack). Verified: attack 1 with no towers (5 leaks) leaves attacksCleared at 0.
- 2026-12-09 Layer 1: score is kills x 10 + attacks cleared x 100 + 500 for a win. Best saved. A kill pays its gold value in kept coins too (coins are the kept currency; gold is in-run only). Shop prices: upgrades base 60/90/75 coins, doubling per level, +25% damage per level, never runs out. Skins 80/120/160. Keep: +25 starting gold (30, growing), +1 max flame (50, growing, cap 30). Save in js/save.js, shop in js/shop.js, written at every change.
- [x] 4. Fun check (bot playtest + fun checks) (proof run-3)
- [x] 5. Show the user (report to the parent agent; the parent shows Good)
- [x] 6a. Layer 1: score and best (segment 14) + save + shop (rules 1, 9, 10) (proof run-4)
- 2026-12-09 Layer 2: first-minute script and curve in design/difficulty.md. Teaching order: build hint first (pulsing ring + six words, in the world), sign hint after the first tower; save.taught skips both for returning players. Quiet help: after two fails at the same attack its pests are 10% weaker, no label. Curve raised after measurement: hp scale 0.18 -> 0.25, attacks 7-8 grown to [13,5] and [15,7] (competent bot won the 0.18 curve with 19 flames; the 0.25 re-run won with 2).
- [x] 6b. Layer 2: difficulty curve (segment 15, design/difficulty.md) (proof run-5)
- [x] 6c. Layer 3: variety by place (segments 05, 06) (proof run-6)
- 2026-12-09 Step 7 audit: all 20 rules checked. Fixed: rule 10 (Shop and Looks are now separate windows), rule 13 (icons beside every shop row's words), rule 8 (panels fade/scale in, 0.25 s), files rule (split art.js/main.js/ui.js into actors.js, boot.js, shop-ui.js; every js file now under 300 lines and 10 kB). Not met at Small bar, recorded: rule 11 (obstacle sets of five drawn blind — written for a flyer/runner; variety here is the curve + places), rule 14 (artefacts — Polished layer 5a), rule 20 (music of a place — no audio until the owner lifts the hold). Partly met: rule 5 (no discrete event strictly every 10-15 s), rule 19 (visual wow only, music/silence out with the audio hold), rule 12 (no sound/music controls — there is no audio to control).
- [x] 7. Raise to the bar (Small: nothing beyond layers 0-3 + the rules) (proof run-7)
- 2026-12-09 Step 8: release check. Local production build (no build step): load 162-240 ms, 134.5 KiB on disk, 60.3 fps avg (worst 1 s 56 fps) over a minute of the busiest play, heap 10 -> 10 MiB, tab-hide stall advances game.time 0.06 s for 5 s hidden (dt capped at 0.05 s), competent bot won in 238 s with 0 errors. Pages enabled (main, root); live URL returns 200 for index + all 15 js files + og.png, text fetch shows the title and content. Limitation: this VM's Playwright Chromium cannot reach any https site (tunnel failure, example.com too), so the live in-browser bot run could not execute from here; the served files are the ones bot-tested locally. No real phone was available; only the emulated 390x844 size was checked. Manifest/service worker and store app not asked for.
- [x] 8. Release check (bot playtest of several minutes, segment 17) (proof run-8)
- [ ] 8. Release check (bot playtest of several minutes, segment 17)   <- next
- [ ] 6c. Layer 3: variety by place (segments 05, 06)
- [ ] 7. Raise to the bar (Small: nothing beyond layers 0-3 + the rules)
- [ ] 8. Release check (bot playtest of several minutes, segment 17)

## Known problems
- The Dart tower's face is small at play size (seen in run-1).
- Late-attack stalls are shorter now: the longest no-progress stall in the final layer-3 runs was 13 s (competent) and 8 s (winning run), down from 38 s in run-5. Still worth watching at the release check.

## Waiting on
- (none)
