# Proof notes — run-4 (step 6a, layer 1: score and best + save + shop)

## What was run
`node proof-shop.mjs <repo> /tmp/td-proof-step6a`, Playwright
Chromium, desktop 1280x720 and mobile 390x844, all real input.

## Numbers
- Real earning: first kill paid 6 kept coins (a kill pays its gold
  value in kept coins too). No coin grant was used for earning.
- Shop buys (coins granted by evaluate as setup only, 500):
  Dart +1 bought for 60 (up.dart 1, coins 440); moss skin bought
  for 80 (skin moss, coins 360). Prices and balances checked
  against the save, not the screen.
- Run end: score 20 (2 kills x 10), best 20, coins 366, and the
  next-unlock line "You can buy +25 starting gold now".
- Save survives a reload: up.dart 1, skin moss, coins 366, best 20.
- Erase: two presses within 3 s cleared the save (null after reload).
- Console/page errors: 0, desktop and mobile.

## What was looked at
- shop-desktop.png: three sections (Tower strength, Tower looks,
  The keep), wood panel, brass buttons, coins kept at the top.
  Nothing overlaps; the game is dimmed behind.
- fail-with-score.png: score, best, coins kept, next-unlock line,
  flames and gold in hand, Try again button.
- shop-mobile.png: same shop at 390x844, fits.

## Fix made during this step
- The fail/win screens said "Gold kept: N". Gold is in-run only;
  only coins are kept. Now reads "Gold in hand".

## Layer 1 number
- Runs per session: not yet measured with the bot (the proof
  played one run, restarted, and erased). The bot playtest at the
  release check (step 8) will measure runs per session.
