// Proof for step 3, game feel (segment 03): frame sequences for the
// chosen moments — tower squash, cannon hit, leak shake, win burst —
// plus the reduced-motion setting. Run like proof.mjs.
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); }
catch { ({ chromium } = require('/home/hatch/workspace/qa/node_modules/playwright')); }

const dir = process.argv[2], out = process.argv[3];
fs.mkdirSync(out, { recursive: true });
const log = [];
function note(s) { log.push(s); console.log(s); }
const b = await chromium.launch();
const errs = [];
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', e => errs.push('pageerror: ' + e));
p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
await p.goto('file://' + dir + '/index.html');
await p.waitForTimeout(600);
async function clickCell(c, r) {
  const box = await p.locator('#c').boundingBox();
  await p.mouse.click(box.x + (c + 0.5) / 12 * box.width, box.y + (r + 0.5) / 8 * box.height);
}
async function waitFor(fn, label, tries) {
  for (let i = 0; i < (tries || 60); i++) {
    if (await p.evaluate(fn)) return true;
    await p.waitForTimeout(100);
  }
  throw new Error('timeout waiting for ' + label);
}
// build Dart + Cannon, start attack 1 with real input
await p.click('#tower-dart');
await clickCell(5, 0);
await p.click('#tower-cannon');
await clickCell(5, 2);
await p.click('#sign');
await waitFor(() => TD.diag.state === 'playing', 'attack 1');
// tower squash, peak frame: a tower's squash is above half
await waitFor(() => TD.game.towers.some(t => t.squash > 0.5), 'tower squash peak');
await p.screenshot({ path: out + '/feel-squash-peak.png' });
note('squash peak captured');
// end frame, 300 ms later
await p.waitForTimeout(300);
await p.screenshot({ path: out + '/feel-squash-end.png' });
// cannon boom, peak frame
await waitFor(() => TD.game.parts.some(x => x.kind === 'boom'), 'cannon boom', 120);
await p.screenshot({ path: out + '/feel-boom-peak.png' });
note('boom peak captured, kills=' + await p.evaluate(() => TD.diag.kills));
// leak shake: one flame left, then place a pest just before the exit
// with a hook (the leak itself was proven with real play in run-1;
// the hook only sets up the frame). Wait for the shake, capture it.
await p.evaluate(() => {
  TD.game.flames = 1;
  var e = TD.spawnEnemy(TD.game, 'scuttler', 1);
  e.x = 10.6 * 48; e.y = 6.5 * 48; e.wi = 5;
  TD.game.enemies.push(e);
});
await waitFor(() => TD.game.shake > 0, 'leak shake', 60);
await p.screenshot({ path: out + '/feel-shake.png' });
note('shake captured, flames=' + await p.evaluate(() => TD.diag.flames));
// death animation, then the end screen (rule 6)
await waitFor(() => TD.diag.state === 'over', 'fail screen', 30);
await p.screenshot({ path: out + '/feel-fail.png' });
note('fail screen after death animation');
// win burst via the state hook (screenshots only)
await p.evaluate(() => { TD.restart(TD.game); TD.setState('win'); });
await p.waitForTimeout(400);
await p.screenshot({ path: out + '/feel-win.png' });
note('win burst captured, state=' + await p.evaluate(() => TD.diag.state));
// reduced motion: open settings with real input, check the box,
// then a leak must not shake
await p.evaluate(() => { TD.restart(TD.game); });
await p.click('#sign');
await waitFor(() => TD.diag.state === 'playing', 'attack 1 again');
await p.locator('#hud .icon-btn').nth(1).click(); // settings gear
await p.waitForTimeout(300);
await p.check('#opt-motion');
await p.click('#btn-close-settings');
await p.evaluate(() => {
  TD.game.flames = 1;
  var e = TD.spawnEnemy(TD.game, 'scuttler', 1);
  e.x = 10.6 * 48; e.y = 6.5 * 48; e.wi = 5;
  TD.game.enemies.push(e);
});
await waitFor(() => TD.diag.flames === 0, 'leak under reduce motion', 60);
const shake = await p.evaluate(() => TD.game.shake);
note('shake under reduce motion: ' + shake);
if (shake !== 0) throw new Error('shake not reduced');
await p.close();
await b.close();
note('errors: ' + errs.length);
if (errs.length) { errs.forEach(e => note('  ' + e)); throw new Error('errors during proof'); }
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n');
console.log('PROOF OK');
