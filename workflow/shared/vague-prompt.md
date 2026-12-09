# From a short prompt to a brief, without an interview

Most prompts are one line, and the user wants a game, not a questionnaire. So the agent decides, records each decision, and keeps it cheap to change.

## Rules

1. **Keep the user's words verbatim.** Copy every sentence the user writes about the game into `GAME_STATE.md` under "User's words"; append, never rewrite.
2. **Ask one question at most, and only when the answer changes what is built first.** Ask "2D or 3D?" when the prompt gives no hint; decide colour, names and level count.
3. **Mark every guess.** Tag each brief field the user did not give `(guessed)`, so the user can scan for the word and overrule it.
4. **Guess from the genre's best-known games, not the average.** Name two reference games per guess, showing where it came from.
5. **Check the design against the user's words before building.** List what the brief omits, weakens or contradicts; fix it until the list is empty, again at every change.
6. **Show the brief after the first playable, not before.** The first reply holds the build and a five-line summary of the guesses.

## The brief

One page, written to `design/brief.md`.

```
# <Working title>
Pitch: one sentence a friend would repeat.
Genre: <genre> (+ <second genre> if a mashup)
Player does: <primary verb>, also <secondary verbs>
Loop contract: Player does <verb> to achieve <objective> while <pressure> creates risk;
               success gives <reward>, failure causes <cost / retry>.
Repeats every 5-30 seconds: ...
Changes over 1-5 minutes: ...
Lose, learn, restart: how the player fails, what it teaches, how fast they are back in.
A better player does differently: ...
Look and sound: three words + two reference games.
Camera and controls: ... (touch and keyboard both, unless the user said otherwise)
Features (7 at most): [ ] ... each becomes one build step
Out of scope: ...
Avoid: everything the user rejected, in their words.
Build order: riskiest part first.
```

Sources: the loop contract and the two time lines, threejs-game-skills; rule 1, the seven-feature cap, "Out of scope", "Avoid" and "Build order",
Claude-Code-Game-Studios; rule 1 also VibeGame's goal file.

A brief without pressure and consequence is a scene, not a game: add both before writing code.

## Mashups

When the prompt joins two genres, decide which genre owns each system (input and camera, failure, progression, screen layout).
Then find the seam: the one moment where one genre's verb changes the other's system.
Build the seam first, for it is the reason the mashup exists. (From Claude-Code-Game-Studios' mashup sheet.)

## Seven-feature pushback

When the prompt lists more than seven features, build the seven the loop cannot work without and move the rest to "Out of scope".
Say so in the first reply; they return as later steps.

