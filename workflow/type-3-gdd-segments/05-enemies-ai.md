# 05 Enemies and AI

## When to use

The prompt asks for enemies, AI or more enemy types, or the existing enemies all play the same.

## Inputs

- The player's verbs and the combat sentence, if segment 04 was run.
- How many types the bar asks for. Small: 2. Polished: 4. Premium: 6 plus an elite form.

## Steps

1. Give every enemy type one job, written as what it forces the player to do:
   "makes you move", "makes you look up", "punishes standing still", "protects others". Two types with the same job are one type.
2. Write each type as one row of `design/enemies.md`: job, how it moves, its one attack, its wind-up, how it dies, its silhouette.
3. Use a small state machine per type: idle, notice, approach, wind-up, attack, recover, hurt, dead, kept in data where possible.
4. Every attack has a wind-up the player can read. Faster enemies get clearer wind-ups, not shorter ones.
5. Types are told apart by shape and movement first, colour second.
6. Decide the mix. Interest comes from pairs: write two or three that ask for a different answer than either type alone.
7. Cap how many attack at once so that a crowd is readable; the rest circle or wait.
8. Enemies never get stuck: test against walls, corners and each other.
9. Add test hook states that spawn each type alone and each written pair.

## Done checks

- [ ] Each type has a one-line job, and no two jobs match.
- [ ] In a screenshot with all types, each can be named from its silhouette at the phone size.
- [ ] Each attack's wind-up is visible in a captured frame sequence.
- [ ] A bot that uses one tactic for everything loses to at least one written pair.
- [ ] A few minutes of bot play shows no enemy stuck in place (position unchanged while in the approach state).
- [ ] Frame rate holds with the largest planned group on screen.

## Repos that help

- Claude-Code-Game-Studios: combat and level team orchestrators, genre sheets (headings and names read).
- threejs-game-skills: gameplay systems skill; scorecard row "Obstacles/enemies: readable role-specific forms, telegraphs" (read).
- awesome-copilot game-engine: collision and loop references (headings read).

The job-per-type rule, the pairs and the attack cap are this project's own.

