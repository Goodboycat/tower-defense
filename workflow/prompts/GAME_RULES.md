# Game rules

Game development only. One rule per line; a chat corrected about a game fixes the line in the same commit.
The builder prompt (`tools/build-brain.mjs`) is written from these and keeps the numbers 1 to 22. Other files cite a rule by number or tag.

## first

- Make a master plan with deep thinking before acting: the loop, the places, the obstacles and the shop are thought through first, then built.

1. **Repos.** Build the game from the repos in `game-workflows/REPOS.md`. The builder reads the repo each step names — the genre sheet before the brief, the effect catalogue before a new effect, the material spec before code, the HUD and menu critique before the release check — and follows what they say instead of guessing. A named repo is never skipped for not having been opened.
2. **Licences.** Licence first: only CC0, public domain, MIT-like, or CC BY (credit kept in the index). No share-alike, no non-commercial, no 'may not be redistributed'. If the licence file was not read, the asset does not go in. Nothing ripped from a shipped game: animation data, sprites, sounds and effects taken out of a shipped game's files are the publisher's copyright; facts are free (move lists, frame counts). One index per folder (`index.json`, one entry per line). The server writes `CREDITS.md`, never the model, which invents credits. It lists only what the game's own files use; a game that uses nothing from anyone says so. The game does what the licence requires: credit where it asks for credit, its licence text where it asks for it, nothing it forbids. A thing whose licence the game cannot meet is not used.

## general

3. **Reward.** A high score alone is forbidden. The player keeps what a run earns (currency, levels, unlocks), saved on the device, and every run ends showing how near the next unlock is.
4. **UI material.** Every panel, button, bar and number is made of the hero's own material and moves like it (paper unrolls, a flame flickers, a seal stamps). A plain rounded rectangle with text is a fault.
5. **Birth.** The menu is the first scene of the game: the hero alive in its world, the start control part of that scene.
6. **Opening.** A cinematic of 1 to 3 seconds, fitted to the genre and the hero's wish, runs into play with no cut, no fade and no loss of control. From the second run it is shorter or skippable.
7. **Pace.** Every 10 to 15 seconds something changes that is not an obstacle (a speed step, a place, a reward event), announced by an animation under one second.
8. **Death.** Failing plays the hero's death animation (0.6 to 1.2 s: hit, reaction, fall or burst); only then the end screen arrives, itself animated.
9. **Art.** Never flat circles and rectangles. Cartoon: exaggerated proportions, a dark outline of 3 to 5 px, two or three tones per shape, squash and stretch, faces where a thing can have one, layered backgrounds.
10. **Motion.** Hero, enemies, pickups, obstacles and every UI element appear, idle, move, react and die in animation. Nothing pops in, stands frozen or vanishes.
11. **Save.** The game never starts over. Currency, things owned, levels, stage and settings are written at every change and read at the start; closing mid-run loses that run at most. The save stays even when the user logs out: on the device at once, on the account when signed in.
12. **Spend.** Currency buys at least three kinds of thing (skins, powers, stats raised one by one) at growing prices, and never runs out of things to buy. What changes play and what changes looks sit in separate shop windows.
13. **Curiosity.** Difficulty wakes curiosity, which lasts 8 to 12 seconds: so every 8 to 12 seconds a new obstacle arrives. Obstacles come in sets of five, drawn blind, added one by one until five fly together, then discarded for the run. Plan the play time first, write the obstacles as a table, and announce a new thing by itself and a sound, never by words over the play.
14. **Settings.** A window opened from the first scene, in the hero's material: sound, music, erase saved data. Erasing is confirmed twice inside the game (a second press within 3 seconds, or a hold), never by a browser dialog, and clears every key the game wrote. Settings are saved.
15. **Icons.** In the first scene and over play, every control and readout is an icon in the hero's material, 44 px or more, 12 px or more beside its number. Every other screen has words, the icon beside the word.
16. **Artefact.** Each set of progress reached for the first time gives an artefact: kept for ever, never bought, in a window of its own, changing how the game is played rather than raising a number. One per set, five or more, planned as a table, worn by choice.
17. **Built, not said.** What the owner asks for is built into play, not written on the screen. The plan's terms (set, phase, wave, tier, step counts) stay in the files.
18. **Surprise.** An artefact, a new place, a turn of the world arrives unannounced: no empty slot, no greyed row, no counter, no "coming". Rule 3's "how near" covers only what the shop sells.
19. **Places.** Progress carries the player through places (biomes): each changes the background, the land and the structures, entered in play with no cut. What the player meets belongs to its place: every place has its own obstacles and encounters, planned as a table of place, look and obstacles, and none crosses into another place.
20. **New pattern.** A new challenge never repeats the pattern of an old one: it moves, is timed and is answered differently from every challenge before it, since a pattern met for the first time is what excites. Give the obstacle table a pattern column (motion, timing, the answer asked) and let no two rows share one; a faster, larger or recoloured copy is not new.
21. **Wow.** Mixed obstacles keep the challenge; a wow moment gives the relief. When the player passes something hard and a new beginning opens (a set survived, a boss beaten, a new place entered), the game congratulates through amazement, not words: a cinematic view (the camera pulls back or sweeps over the new land, the hero small in it, nothing to dodge) with a music cue of its own that lasts exactly as long as the view, then 2 to 4 seconds of near silence (wind, steps, no music) before the next music starts: that silence is the sense of adventure. Play runs on with no cut; the hero cannot die during it.
22. **Music of a place.** Every place or biome has its own background music: its own theme, key, tempo and instruments, planned as a music column in the places table. It starts after the silence of rule 21 and is never the old theme recoloured.

## files
- A game is many small files, one job each (input, hero, obstacles, shop, save, sound, UI): none above 300 lines or 10 kB. Split a file before it grows past that; a reader opens only the file its change touches.

## tutorial
- A tutorial guides the doing and never stops the game: no pause, no modal, no instruction page. A hint is six words or an icon beside the thing, gone once used.

## proof
- The bot playtest is the last thing, after all tasks, because it consumes too many credits. Never run it in the middle of the build.

## animation
- Every animation is timed and smooth: timed means each key sits at a chosen second and the three shapes land on chosen beats; smooth means eased keys, no pop, no slide, and a clean blend in from and out to the base pose (`library/anim3d/PROMPT.md`).
- A clip is done only when its strip was looked at. A contact sheet alone is not a pass.
- A sheet of 8 to 10 moments cannot show timing and speed, popping between keys, foot sliding, a loop's seam, easing, or a limb passing through the body between two sampled moments.
- Judge a clip so: the pose reads as the move in silhouette; wind-up, hit and recovery are three different shapes; feet stay on the floor unless airborne; no limb goes through the body; a loop's last frame matches its first. At most 3 rounds per clip, then mark it rough with what is wrong.
- Retiming is the first fix for a pop, before any new pose.
- Animation frames are procedural art too: code draws each frame, then a screenshot is taken and the frames are extracted as PNGs.
- To make an animation, make it long, then increase the speed and cut the unnecessary frames.
- When correcting frames, divide the animation frame by frame and take a screenshot, then edit, redo again until the animation is fixed.

## art
- The logo, the banner and every other picture of a game are made with procedural art: code draws on a canvas in the game's palette, shapes and hero, and a screenshot makes the PNG. No image model, no stock picture.
- All art is procedural art: code draws it, then a screenshot is taken and extracted as a PNG.
- A built game carries `art/art.js`, `art/icon.html` (512x512) and `art/banner.html` (1280x720); `tools/art-shot.mjs` writes the PNGs and fails on a flat or wrongly sized canvas.

## sound
- No electric guitar, in any song, effect or built game; a rock part goes to low strings, brass, organ or piano. The electric bass stays.
- No 8-bit sound: no bare square, pulse, triangle or saw wave, no bleep, no chiptune. Use recorded instruments (`library/music/INSTRUMENTS.md`) or layered, filtered synthesis that reads as a real instrument.
- A sound the listening model calls retro, 8-bit, arcade or chiptune is `rough`, not `heard`.
- A real sound is a file, not code: the builder describes each sound and the server finds or makes the file (`notes/real-sfx.md`).
- Music is written for real instruments as a band or orchestra plays it: parts, phrasing, dynamics. Find the recorded tone first; make one only when no free recording exists.
- Skip everything about sfx until the owner says so.

## content
- No demons, devils, hell or the like, in names, story, art or text, even when the user asks: build the game, rename the thing (Corrupted King, Dark King, shadow creatures, ruined kingdom).
- The item of rule 16 is an artefact, never a relic; the word stays out of names, text, code and these files.

## menus
Sent to the builder only for requests about menus, shops or store pages (`build-brain.mjs` reads this tag).
- A screen has a control or a result, not a paragraph.
- One strong line and one button. No second sentence that explains the first.

## writing
- Write concisely: no redundant word, no redundant sentence.
- Make sentences flow: each opening word follows from the sentence before, as speech does.
- State the rule in one sentence; leave out the story and the owner's repeated words.
