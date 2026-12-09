# 06 Level design

## When to use

The prompt asks for levels, a map, stages or procedural generation, or the space is decoration and shapes no decision.

## Inputs

- The player's verbs and the enemy types that exist.
- Hand-made or generated. Default: hand-made for Type 1, generated from hand-made chunks for endless Type 2 games.
- Count for the bar. Small: 1 to 3 levels or one endless track. Polished: 6 to 10. Premium: as the story or ladder needs.

## Steps

1. Write the level plan before building. For each level: what the camera can and cannot see; player start, first decision, first threat, first reward;
   landmarks; how the challenge rises every 20 to 60 seconds or per wave.
2. Give each level one idea, one sentence long: introduced safely, developed, twisted, then combined with an older idea.
3. Block out with plain shapes and play it before any art.
4. Show the goal or the way to it from the start, by light, shape and a landmark rather than an arrow.
5. Alternate tension and rest: a rest point before each hard part makes a retry start close to it.
6. Reward looking around with one optional thing per level that asks for skill, not luck.
7. Keep level data in files (JSON, or a level editor's export), not in code. The research names Tiled and LDtk; neither was examined.
8. Generated levels: build from hand-made chunks, each tagged with a difficulty, on the seeded random, and reject any layout a bot cannot finish.
9. Add a test hook to load any level by name, and for generated levels by seed.

## Places, patterns, wow (game rules 17 to 20)

Write both tables in `design/places.md` before building a place; a row is filled before its code exists.

| Place | Look (background, land, structures) | Obstacles (its own, none shared) | Music (key, tempo, lead) | Wow on entering |
|---|---|---|---|---|
| hills | night ridges, stone gates | sway, gust, kite | C major, 76, flute | view pulls back 6 s, cue 6 s, 3 s quiet |
| marsh | reeds, mist, reed gates | swarm, thread, leaves | A minor, 62, reed | the same shape, its own cue |

| Obstacle | Place | Motion | Timing | Answer asked |
|---|---|---|---|---|
| sway | hills | gap slides up and down | steady, 4 s | wait for the gap |
| thread | marsh | still web across the gap | none | fly round it |

- No two rows of the second table share motion, timing and answer; a faster, larger or recoloured copy is no new row.
- A wow row names the view, the length of its cue (equal to the view) and the silence after (2 to 4 s); nothing can hurt the hero until the view ends.
- No two places share a music row. The cue and the silence are built in `13-audio.md`.
- The rows above are examples: replace them with the game's own.

## Done checks

- [ ] The level plan exists and each level has its one-sentence idea.
- [ ] A bot finishes every hand-made level; for generated levels, 20 seeds in a row are finishable.
- [ ] The first screenshot of each level shows a person where to go.
- [ ] No stretch longer than about 20 seconds with no decision (check the bot's "no progress" stretches).
- [ ] A retry puts the player back within a few seconds of where they failed.
- [ ] The same seed gives the same level.
- [ ] `design/places.md` holds both tables: two places or more, no obstacle in two places, no pattern twice, a music and a wow for each place.
- [ ] Each level is captured at 1280x720 and 390x844 in active play.

## Repos that help

- threejs-game-skills: level or encounter plan in the gameplay systems skill (read).
- Claude-Code-Game-Studios: level template and level team order (headings read).
- awesome-copilot game-engine: tilemap reference (headings read).

