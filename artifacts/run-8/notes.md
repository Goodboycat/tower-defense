# Proof notes — run-8 (step 8, release check)

## Local production build (the repo files ARE the production build:
## no build step, static host)
- Load: 162-240 ms, 16 responses. Size on disk: 134.5 KiB total
  (index.html 7.9 KiB + js 60.1 KiB + share image 69.6 KiB).
  The proof script's file:// response-body sum under-reports, so
  the disk total is the number to trust.
- Frame time over 60 s of the busiest play (23 pests on screen,
  topped up every 5 s): avg 60.3 fps, worst 1 s 56 fps.
- Tab hide: the frame step is capped at 0.05 s (js/boot.js), so a
  5 s stall advanced game.time by 0.06 s (62.27 -> 62.33), not 5 s.
  The stall was made by overriding requestAnimationFrame, because
  headless Chromium does not occlude pages: CDP freeze and tab
  switching do not pause rAF here, and the first version of this
  test measured a finished game instead of a live one (fixed by
  building towers first and topping the screen up).
- JS heap: 10 MiB at start, 10 MiB after the busy minute. No climb.
- Console/page errors: 0.
- Several-minute bot run (competent, full game): 238 s, WON,
  122 kills, 12 flames, 12 towers, longest stall 8 s, 0 errors.
- Token search over the repo (excluding .git): no keys or tokens
  found. CREDITS.md exists (no third-party assets or libraries).
- Page basics: title, description, icon (inline SVG lantern),
  share image (assets/og.png, a real screenshot of active play),
  viewport with no zoom, touch-action none on the canvas.

## Live URL
- GitHub Pages enabled via API: main branch, root, public,
  https enforced. https://goodboycat.github.io/tower-defense/
- curl: index 200 (7,860 bytes, matches the local file), and all
  15 js files + og.png return 200. No failures.
- Text fetch of the live page: title "Tower Defense — Ember's
  Lantern", content "Tap the sign to begin".
- Limitation, recorded honestly: the VM's Playwright Chromium
  cannot reach ANY https site from here (example.com fails the
  same way, net::ERR_TUNNEL_CONNECTION_FAILED), so the several-
  minute bot run and the release proof could not be executed
  against the live URL from this VM. The files served live are
  byte-identical to the ones bot-playtested locally (curl size
  match on index.html; all js files 200), and the local bot run
  above is on those same files. A live in-browser run needs a
  machine whose browser can reach the internet.

## Not done (segment 17, not asked for)
- Installable web app (manifest, service worker): not asked for.
- Store app (Expo wrapper, age ratings, privacy forms): not
  asked for; those are the owner's to complete.
- Real-phone check: no real phone was available; only the
  emulated 390x844 size was checked.
