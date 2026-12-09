// One-tactic bot for step 6c (segment 05 done check): a bot that
// uses one tactic for everything (Darts only) must lose to at least
// one written pair (scuttler + bulwark).
// Run: node bot-one-tactic.mjs <abs path to this folder> <out folder>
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
await p.waitForTimeout(500);
async function clickCell(c, r) {
  const box = await p.locator('#c').boundingBox();
  await p.mouse.click(box.x + (c + 0.5) / 12 * box.width, box.y + (r + 0.5) / 8 * box.height);
}
async function diag() { return await p.evaluate(() => TD.diag); }
const spots = [[5, 0], [7, 0], [4, 3], [3, 5], [8, 0], [1, 5], [8, 3], [5, 5], [10, 5], [3, 2]];
let si = 0;
async function buildNext(d) {
  while (si < spots.length) {
    if (d.gold < 60) { return; }
    const [c, r] = spots[si++];
    await p.click('#tower-dart');
    await clickCell(c, r);
    await p.waitForTimeout(150);
    d = await diag();
  }
}
await buildNext(await diag());
await p.click('#sign');
const t0 = Date.now();
let d;
for (let i = 0; i < 420; i++) {
  await p.waitForTimeout(1000);
  d = await diag();
  if (d.state === 'between') { await buildNext(d); await p.click('#sign').catch(() => {}); }
  if (d.state === 'over' || d.state === 'won') break;
}
note('dart-only: ' + ((Date.now() - t0) / 1000).toFixed(0) + 's, state=' + d.state +
  ' attack=' + d.attack + ' attacksCleared=' + d.attacksCleared +
  ' kills=' + d.kills + ' flames=' + d.flames + ' towers=' + d.towers);
await p.screenshot({ path: out + '/bot-dart-only-end.png' });
await p.close();
await b.close();
note('errors: ' + errs.length);
if (errs.length) { errs.forEach(e => note('  ' + e)); throw new Error('errors during bot playtest'); }
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n');
console.log('BOT ONE-TACTIC OK');
