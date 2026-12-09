# The state file

One file, `GAME_STATE.md`, at the project root. A new chat reads it first and continues. Update it at the end of every step, in the commit of the work.

```
# GAME_STATE

Type: <1 | 2 | 3>      Bar: <Small | Polished | Premium>
Why: <one line>

## User's words (verbatim, append only)
- "..."

## Decisions (newest last)
- <date> <decision> because <reason>

## Guesses the user has not confirmed
- <field>: <value>

## Where things are
- Brief: design/brief.md
- <Type 1> Story: design/story-spine.md, design/POWER_LADDER.md
- <Type 2> Hooks: design/HOOK_LADDER.md
- Run: <command>     URL: <local url>
- Proof: artifacts/<run-id>/

## Steps
- [x] 1. <step> (commit abc123)
- [ ] 2. <step>   <- next
- [ ] 3. <step>

## Known problems
- <what is wrong, where it was seen>

## Waiting on
- <generation job, id, where the output lands>
```

## Rules

- A step is done when its proof exists (`proof-loop.md`), not when the code is written.
- One step, one commit, one push.
- A correction from the user updates the affected lines and steps; a question about status changes nothing.
- Never store keys or tokens here.
- Work larger than one chat is split by chapter (Type 1) or layer (Type 2); only the current one stays expanded under "Steps".

Sources: recovering context from a state file, game-creator; keeping pending job ids so nothing is paid twice, threejs-game-skills; notes inside the repo, harness-kit.

