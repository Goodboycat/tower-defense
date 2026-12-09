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
- Tower costs: Dart 50, Cannon 100, Frost 75 (guessed, from the genre's best-known games).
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
- [ ] 5. Show the user
- [x] 6a. Layer 1: score and best (segment 14) + save + shop (rules 1, 9, 10) (proof run-4)
- 2026-12-09 Layer 2: first-minute script and curve in design/difficulty.md. Teaching order: build hint first (pulsing ring + six words, in the world), sign hint after the first tower; save.taught skips both for returning players. Quiet help: after two fails at the same attack its pests are 10% weaker, no label. Curve raised after measurement: hp scale 0.18 -> 0.25, attacks 7-8 grown to [13,5] and [15,7] (competent bot won the 0.18 curve with 19 flames; the 0.25 re-run won with 2).
- [x] 6b. Layer 2: difficulty curve (segment 15, design/difficulty.md) (proof run-5)
- [ ] 6c. Layer 3: variety by place (segments 05, 06)   <- next
- [ ] 6c. Layer 3: variety by place (segments 05, 06)
- [ ] 7. Raise to the bar (Small: nothing beyond layers 0-3 + the rules)
- [ ] 8. Release check (bot playtest of several minutes, segment 17)

## Known problems
- The Dart tower's face is small at play size (seen in run-1).
- Late attacks can stall: the competent bot had a 38 s stretch with no kill at hp scale 0.25 (high-hp bulwarks being chipped). The bot only builds between attacks; a player can build mid-attack. Re-check at the release check.

## Waiting on
- (none)
