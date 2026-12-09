# Tower Defense (working title)

Pitch: Ember the firefly-keeper holds his lantern against the garden pests, one wooden tower at a time.
Genre: tower defense (+ base defence)
Player does: place towers, also sell or move nothing — placement and choice are the verbs.
Loop contract: Player places towers to stop pests reaching the lantern while attacks arrive on a timer; success gives gold and kept ember-coins, failure costs a lantern-flame and the run ends, one tap restarts.
Repeats every 5-30 seconds: an attack arrives, towers fire, gold ticks up, the player builds or saves.
Changes over 1-5 minutes: a new pest type, the place changes at attack 5, difficulty rises by combination (new pairs, not just more pests).
Lose, learn, restart: flames out, the lantern crumbles in a short animation, the end screen shows kept coins and how near the next unlock is; one tap starts a new run in under two seconds.
A better player does differently: builds kill-zones at the bends, mixes Frost with Cannon, saves coins for the upgrade that fits the next place.
Look and sound: warm wood, brass, glow. Reference games: Bloons TD (tower placement, waves), Plants vs. Zombies (kept currency between runs, cartoon faces). Sound: none — on hold by the owner.
Camera and controls: top-down, fixed view of one garden. Touch (tap a tower, tap a cell) and mouse/keyboard both; Escape pauses.
Features (7 at most): [ ] place towers [ ] attacks and places [ ] kept coins and save [ ] shop [ ] settings [ ] game feel [ ] bot-proofed loop
Out of scope: audio and music (sound hold), artefacts (Polished layer 5a), daily and weekly layers, Polished/Premium segments.
Avoid: flat circles and rectangles (rule 7); a high score as the only reward (rule 1); plain rounded-rectangle UI (rule 2); the plan word "wave" on screen (rule 15).
Build order: riskiest part first — the loop (placement + attacks + fail/restart), then feel, then layers.

## Guesses (vague-prompt: every guess tagged, two reference games each)
- Tower costs 50/100/75, 8 attacks, 20 flames, 150 starting gold (guessed; Bloons TD, Plants vs. Zombies).
- Frost slows to 60% for 1.5 s; Cannon splash 0.9 cells (guessed; Bloons TD, Plants vs. Zombies).
- Enemy types Scuttler, Bulwark, Skitter, Mound (guessed; Bloons TD, Plants vs. Zombies).
- Places Moss Garden and Ember Hollow (guessed; Plants vs. Zombies, Bloons TD).
- Shop sells tower stat upgrades, tower skins, keep upgrades (guessed; Bloons TD, Plants vs. Zombies).

## Check against the user's words
- "2D minimalist topdown towerdefense game": 2D top-down kept; "minimalist" read as a plain, uncluttered look, not as flat shapes and not as an exemption from rule 7 — the art is cartoon (outlines, tones, faces) kept simple.
- "using my workflows": router run, Type 2 steps in order, 20 game rules, one step one commit with proof.
- Nothing in the brief contradicts or weakens the user's words.
