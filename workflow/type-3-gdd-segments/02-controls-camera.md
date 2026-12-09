# 02 Controls and camera

## When to use

Controls feel late, floaty or stiff; touch is missing; the camera hides what matters; or a new move (dash, jump, aim) is being added.

## Inputs

- The verbs the player has, and which is used most.
- Target devices. Default: keyboard and mouse on desktop, touch on phone, both checked.
- View: side, top-down, first person, third person.

## Steps

1. List every action with its key, its touch control and its gamepad button if any, in one table of `design/controls.md`.
2. Put the most-used verb on the easiest input: space or left click, and a thumb's natural spot on a phone.
3. Respond on the frame of the press: the move starts first and animation catches up.
4. Add forgiveness where it applies: a short buffer for a press made just before it is allowed, and a short grace period after leaving a ledge.
   Tune by feel, starting near a tenth of a second.
5. Touch: controls sit in the lower corners, away from the system gesture edges; targets are about 44 px or more; nothing important is under a thumb.
6. Camera: the player sees where they are going, not where they have been. Lead in the direction of movement and smooth the follow.
   The horizon stays still during a jump unless the player lands somewhere new.
7. 3D third person: the camera never passes through walls, and the player can always re-centre it.
8. A new move comes with an input, a cooldown or cost, a clear start and end, and one thing in the level that asks for it.
9. Stop page scroll, zoom and text selection on the game surface on phones.

## Done checks

- [ ] Every action works by keyboard and by touch, proven with real input in Playwright at 1280x720 and 390x844.
- [ ] Holding a direction moves the player the expected distance (your own runs: distance under held input).
- [ ] A press made just before landing still triggers the jump or action.
- [ ] On the phone screenshot, no control covers the player or the thing they must watch.
- [ ] The camera keeps the player and the next threat on screen in a captured sequence of a fast move.
- [ ] The page does not scroll or zoom when playing on touch.

## Repos that help

- threejs-game-skills: input and camera rig in its scaffold; game-feel order (read in depth, game-feel in part).
- emilkowalski/skills: gestures and mobile-native (headings read).
- awesome-copilot game-engine: controls reference (headings read).
