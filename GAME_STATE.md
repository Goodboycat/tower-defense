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
- 2026-12-09 Rule 15 (built, not said): the plan word "wave" never appears on screen. Wave progress is shown as a row of 8 small lantern icons that light up as attacks are survived, with no counts and no words.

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
- [ ] 2. The loop, with no menus (segments 01, 02)   <- next
- [ ] 2. The loop, with no menus (segments 01, 02)
- [ ] 3. Game feel (segment 03)
- [ ] 4. Fun check (bot playtest + fun checks)
- [ ] 5. Show the user
- [ ] 6a. Layer 1: score and best (segment 14) + save + shop (rules 1, 9, 10)
- [ ] 6b. Layer 2: difficulty curve (segment 15)
- [ ] 6c. Layer 3: variety by place (segments 05, 06)
- [ ] 7. Raise to the bar (Small: nothing beyond layers 0-3 + the rules)
- [ ] 8. Release check (bot playtest of several minutes, segment 17)

## Known problems
- None yet. No human has played it.

## Waiting on
- (none)
