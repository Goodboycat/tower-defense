# 14 UI, HUD and menus

## When to use

The prompt asks for a menu, HUD, UI, settings or pause, or the HUD looks like a debug panel.

## Inputs

- What the player must know every second, every minute, and only sometimes.
- The look from `design/look.md`.
- Target sizes: 1280x720 and 390x844 by default.

## Steps

1. Sort information into three groups. Every second (health, ammo, timer): on the HUD, near where the player looks.
   Every minute (score, objective): at an edge. Sometimes (settings, stats): in a menu.
2. Remove from the HUD anything the player does not act on.
3. Show state in the world where you can (a health bar on the enemy, a glow on the item) before adding HUD.
4. Design the HUD for the genre: meters, icons and shapes that belong to this game. A row of rectangular stat cards is the generic look to avoid.
5. Over the first scene (the main menu) and over play, controls and readouts are icons, not words: a shape is read faster and leaves the scene a scene.
   Draw each in the game's material, 44 px or more for a thumb, a number beside it where needed.
   Every other screen (shop, settings, fail, win, lists) has words, with the icon beside the word: there the player stops to read and choose.
6. Keep the HUD off the play path and inside the phone's safe areas, checked with a screenshot.
7. Text: readable at the phone size, never clipped, never overlapping. Test the longest value (a six-digit score, the longest name).
8. Screens needed at Polished: title, pause, settings, fail, win. Each has one obvious main button. Fail leads to retry in one input.
9. Every control works by touch, mouse and keyboard, with a visible focus state. Escape or Back pauses.
10. Values that change animate briefly, to be noticed. Menu transitions are short (about 0.2 to 0.3 seconds).
11. Pausing really pauses: game time, timers, audio.
12. Settings to include: music and effects volume, reduce motion and flashes, and controls help. Save them.
13. Add test hooks to open each screen by name.

## Done checks

- [ ] On the captures of the first scene and of active play no control or readout is a word: icons, with numbers.
- [ ] The shop, settings and end screens have words beside their icons.
- [ ] Each screen is captured at 1280x720 and 390x844 and was looked at.
- [ ] No text is clipped or overlapping with the longest values in place.
- [ ] On the phone screenshot of active play, no HUD element covers the player or the path ahead.
- [ ] Every button is reached and pressed by keyboard alone and by touch alone.
- [ ] Pause stops the frame counter's game time; resume continues from the same state.
- [ ] From the fail screen, one input starts a new run.
- [ ] Settings survive a reload.
- [ ] Text and background contrast is enough to read outdoors on a phone (aim for the 4.5 to 1 ratio used for web text).

## Repos that help

- threejs-game-skills: scorecard UI/HUD row, and "HUD is mostly rectangular stat cards" as an automatic failure (read).
- impeccable: critique, audit and polish pass (headings read).
- taste-skill, ui-ux-pro-max-skill: art direction, palette and font lookup (headings read).
- emilkowalski/skills: gestures, mobile-native, break-ui (headings read).
- anthropics/skills frontend-design and webapp-testing; vercel-labs web-design-guidelines (headings read; no root LICENSE file in either repo).

