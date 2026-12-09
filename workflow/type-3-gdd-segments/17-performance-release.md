# 17 Performance and release

## When to use

"Lag", "slow", "publish", "ship", "Android". Also the last step of Type 1 and Type 2.

## Inputs

- Target devices. Default: a mid-range phone browser and a laptop.
- The host. Default: any static host; this project uses Cloudflare Pages.
- A game that passes its own done checks.

## Steps

**Performance**

1. Measure before changing anything: frame time over a minute of the busiest play, load time, download size. Write the numbers down.
2. Find the biggest cost first with the browser's performance tools. Do not guess.
3. Usual causes, in the order to check: too many draw calls or objects, objects created every frame (which causes pauses), oversized images,
   effects on every pixel, physics on too many bodies, work done while off screen.
4. Fix one thing, measure again, keep or revert.
5. Cap the device pixel ratio on phones and offer a lower quality setting.
6. Make the game independent of frame rate: movement uses elapsed time, and a long pause (tab hidden) does not make things jump.
7. Load first what the first screen needs, the rest during the title or first level.

**Release**

8. Run a production build and test that build, not the dev server.
9. Bot playtest the build for several minutes: no console errors, and memory does not keep climbing.
10. Check on a real phone if one is available; otherwise say that only the emulated size was checked.
11. Page basics: title, description, icon, share image, viewport tag, no scroll or zoom on the game.
12. Installable web app, if asked: a manifest and icons. Offline play needs a service worker; test an update, so that players do not stay on an old version.
13. Android or iOS store app: a wrapper is needed. The research documents name Expo skills (headings read).
    Store rules, age ratings and privacy forms are the owner's to complete.
14. List every third-party asset and library with its licence in `CREDITS.md`. Check the licence notes in `../REPOS.md` for anything taken from those repos.
15. Deploy, then run the proof loop against the live URL, not the local one.
16. Never put keys or tokens in the build or the repo.

## Done checks

- [ ] Before and after numbers for frame time, load time and size are in the notes.
- [ ] The busiest moment holds the target frame rate at the phone size, or the shortfall is written down.
- [ ] A several-minute bot run on the production build ends with no console errors.
- [ ] Hiding and showing the tab does not break the game.
- [ ] The live URL was opened in a real browser after deploy, and screenshots of active play at both sizes were looked at.
- [ ] `CREDITS.md` exists.
- [ ] A search of the build output finds no keys or tokens.

## Repos that help

- threejs-game-skills: QA and release skill, evidence manifest, canvas inspector, performance row of the scorecard (skill file read, references in part).
- awesome-copilot game-engine: publishing reference (headings read).
- expo/skills: phone app wrapper (headings read).
- superpowers: verification before a completion claim (headings read).
