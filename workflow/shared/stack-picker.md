# Stack picker

Pick the smallest stack that fits. Decide once, write it in `GAME_STATE.md`, never switch mid-build.

Only threejs-game-skills, game-creator and the awesome-copilot game-engine skill were read for this page.
The other libraries are named in the research documents, unexamined: check their current docs and licences before picking one.

| Game | Default | Notes |
|---|---|---|
| 3D, any type | Three.js + TypeScript + Vite | threejs-game-skills ships a scaffold with loop, input, camera rig, HUD, seeded random and Playwright tests. Use its script. |
| 2D with sprites, tilemaps, physics | Phaser | Use the official `npm create @phaserjs/game@latest`. |
| 2D, small | Plain Canvas | Good for Small bar. |
| Mostly menus and numbers (idle, card, word, trivia) | DOM + CSS | A canvas adds nothing. |

| Need | Options named in the documents |
|---|---|
| Physics | Rapier (threejs-game-skills' default for real simulation), Matter.js, cannon-es |
| Levels | Tiled, LDtk |
| Pixel effects | pixelfx (244 code effects, sprite-sheet export) |
| Sound effects | Small, or no shell: Web Audio in code (jsfxr or ZzFX style parameters). Polished and up, with a shell: lumina-sfx renders WAV offline, no model, no key |
| Music | Code sequencer on Web Audio; Tone.js when layers follow game state. A full song needs ACE-Step-1.5 and a GPU |
| Playback | Web Audio directly; howler.js for many files |
| Voice | kokoro (CPU) or dia (two speakers), lines rendered to files. Premium only |
| Multiplayer | Colyseus; game-creator uses PartyKit |
| Cutscene or trailer video | Remotion, HyperFrames, Blender skills |
| Phone app wrapper | Expo skills |
| Tuning panel | lil-gui, Tweakpane |

## Rules

- Use the engine's own scaffold command and read its current install page; never set up from memory.
- Keep files small, one job each (`prompts/GAME_RULES.md`, `files`).
- No paid service is required. Where image, 3D or audio keys exist, spend them on hero surfaces at Premium bar; otherwise build those in code.
- Godot, Unity and Unreal are supported by Claude-Code-Game-Studios, yet the agent cannot play those builds in a browser: the proof loop then needs an exported web build or the engine's test runner.
- Hosting: any static host; this project uses Cloudflare Pages.

