# Work rules

Every chat reads this. One rule per line; a corrected chat adds one line, without the story.

## work
- Say a thing once, in one file; every other file points at it. Search before writing.
- Rules live by purpose: games in `prompts/GAME_RULES.md`, the site in `SITE_RULES.md`, chat work here.
- The task list is kept as `TODO.md` says.
- Proof before done: screenshots at 360 and 1280, 0 console errors, looked at. State what was seen and what was not.
- Delete what a new version replaces, in the same task. No filler; name the repo an idea came from; claim no reading that did not happen.
- What cannot be taken is authored from the reference, one item at a time, checked frame by frame. Refuse only the taking: files, traced frames, names, looks.
- Libraries come first: animation to the end, then 3D, 2D, UI; sound and music last.
- A library's `PROMPT.md` is written only from doing that job.
- Green CI is not proof of deploy: after a push to `site/` or `functions/`, fetch the changed file live; if stale, read the deploy log.
- A test never leans on the order of rows made in the same instant. When CI fails and the test passes locally, read the failing log line before touching code.
- A script that writes then commits puts each step on its own line, tests last before `git commit`; its message names only files `git show --stat` lists.

## writing
- Write concisely: no redundant word, no redundant sentence.
- Make sentences flow: each opening word follows from the sentence before, as speech does.
- State the rule in one sentence; leave out the story and the owner's repeated words.

## context
- Push after every working edit; an unpushed edit dies with the chat.
- Check size before opening (`wc -c`). Over 10 kB: `grep -n`, then read the range. Cut all command output (`| tail`, `| cut -c1-200`).
- `DONE.md` is never opened; `tools/gw-done.py` appends to it.
- An edited file keeps lines under 200 characters and stays under 20 kB; cut a larger one first.
- A state file holds position and open steps; history goes to a file nobody reads.

## games
- A game lives in its own repo with a copy of the subscriber's build inputs (`shared/`, its type's workflow, `type-3-gdd-segments/`, `prompts/`) and is built from that alone.
- A game's chat never reads this repo's `TODO.md`, `todo/` or `DONE.md`.
- The gallery copy is packed from the game repo: `GAME_SRC=../<repo> node tools/gallery-pack.mjs ...`.
- A changed workflow or prompt is copied to every game repo's `workflow/` in the same task.

## secrets
- Workflows, prompts and repo names never reach the browser: no such pages, no repo name in HTML, JS or API replies. `tests/` greps `site/` for them.
- Keys and tokens live in Cloudflare secrets, never in the repo, even when pasted in chat. A Stripe price id is public; a key is not.

