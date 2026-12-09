# HOOK LADDER: <working title>

Copy to `design/HOOK_LADDER.md`. Each of the four rungs has one reason to continue and one number that proves it.
Build from the bottom: a rung waits until the one below it passes.

| Rung | Time span | Reason to continue | What the player decides | Number that proves it | Pass mark | Built? |
|---|---|---|---|---|---|---|
| Loop | 5-30 s | | | | | [ ] |
| Session | 3-10 min | | | | | [ ] |
| Day | comes back tomorrow | | | | | [ ] |
| Week | still here in 7 days | | | | | [ ] |

## What goes in each rung

- **Loop**: the verb, the pressure, the near miss. Reasons: "I almost had it", "one more try".
  Number: retries per minute, share of runs restarted within 3 seconds of failing.
- **Session**: something that changes over minutes: a rising difficulty, a run-long build, a level set.
  Number: median session length, runs per session.
- **Day**: something new tomorrow that is about play: a daily seed everyone shares, a daily goal, a streak that unlocks a mode.
  Number: share of players with a second day.
- **Week**: something that takes days to finish or changes weekly: a collection, a ladder, a weekly rule change.
  Number: share of players active on day 7.

## Where the numbers come from

Before real players exist, measure with the bot playtest and your own runs, and say so. A pass mark is a guess, tagged `(guessed)`.
Day and week numbers need players: leave them blank until there are some, never invented.

Count events locally first (in `localStorage`); sending them anywhere is the owner's decision.

## Ladder checks

1. Every reason is about playing, not about collecting a gift.
2. Every rung contains a decision. "Tap to claim" is not a decision.
3. No rung makes the rung below it easier to skip.
4. Nothing on the ladder blocks the loop behind a wait, an ad or a payment.
5. Each rung's number can be read from the diagnostics object or a local counter.
6. Everything the user asked for sits on a rung.

## Example (endless runner, Small bar)

| Rung | Reason | Decides | Number | Pass mark |
|---|---|---|---|---|
| Loop | "I clipped that by a pixel" | jump now or wait | restarts within 3 s | 70% (guessed) |
| Session | speed rises, new obstacle every 30 s | risk the coin line or stay safe | runs per session | 6 (guessed) |
| Day | same seeded track for everyone today | learn today's track | (needs players) | |
| Week | not built | | | |

