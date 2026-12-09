# Router: which workflow, which bar

Run this first on every new game prompt: one reading, no questions.

## 1. Which workflow

Check in order; stop at the first match.

**Type 3 (one aspect)**: the prompt names a part of a game, or a game exists in the folder and the prompt asks for a change:
"add a dash", "make the combat feel better", "design the economy", "better menus", "I need a boss", "write the GDD for crafting".
Go to `type-3-gdd-segments/INDEX.md` and pick the segment.

**Type 1 (AAA story)**: the prompt asks for a story, chapters, named characters, cutscenes or cinematics, boss battles as events,
a hero who gains powers, "epic", "like God of War / Zelda / Hollow Knight / Elden Ring".
A single boss without a story is Type 3 (`07-boss-encounter`).

**Type 2 (daily loop)**: everything else, and whenever the prompt says mobile, Android, casual, arcade, puzzle, idle, runner, merge, tower defense, "addictive", "daily", high score, levels, upgrades.
Most one-line prompts land here: "Make a space shooter" is Type 2.

**Mixed prompts.** The type is the part the player spends most minutes in.
"An idle game with a story" is Type 2 plus segment `11-narrative`.
"A story game with daily quests" is Type 1 plus segments `10-economy-progression` and `16-retention-liveops`, added once chapter 1 works.

## 2. Which bar

The user's words set the bar; never raise it yourself (rule from the threejs-game-skills director).

| Bar | Words that set it | What it means |
|---|---|---|
| Small | "simple", "quick", "small", "prototype", or nothing at all | The good version of exactly what was asked. One screen of play. Shapes and generated sound are fine. |
| Polished | "polished", "nice", "good-looking", "juicy", "for my portfolio" | Authored look, sound on every action, menus, mobile and desktop both checked. |
| Premium | "AAA", "premium", "epic", "release-ready", "less basic", "cinematic" | Every visible surface authored. Scored with the visual scorecard in segment `08`. A first playable is not done. |

"Less basic" rejects the current look: treat it as Premium.

Type 1 defaults to Polished, since story and bosses do not read at Small. Types 2 and 3 default to Small.

## 3. Write the result

Put these four lines atop `GAME_STATE.md` (see `state-file.md`) and tell the user in one sentence what you will build:

```
Type: 2 (daily loop)
Bar: Small
Why: one-line arcade prompt, no story words, no quality words
User's words: "make a space shooter"
```

When the user later changes the type or bar, change these lines and carry on; keep the work that still fits.

