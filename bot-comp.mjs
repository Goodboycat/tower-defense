// Competent-bot re-measure after a difficulty-table change (segment 15
// step 10): same build order and play as bot-curve.mjs, all 8 attacks.
// Run: node bot-comp.mjs <abs path to this folder> <out folder>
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
const url = dir.startsWith('http') ? dir : 'file://' + dir + '/index.html';
await p.goto(url);
await p.waitForTimeout(500);
async function clickCell(c, r) {
  const box = await p.locator('#c').boundingBox();
  await p.mouse.click(box.x + (c + 0.5) / 12 * box.width, box.y + (r + 0.5) / 8 * box.height);
}
async function diag() { return await p.evaluate(() => TD.diag); }
const buildList = [
  ['dart', 5, 0], ['cannon', 6, 2], ['dart', 7, 0],
  ['dart', 4, 3], ['cannon', 7, 5], ['frost', 3, 5],
  ['dart', 8, 0], ['dart', 1, 5], ['frost', 10, 5],
  ['cannon', 3, 2], ['dart', 8, 3], ['dart', 5, 5],
];
let bi = 0;
async function buildNext(d) {
  while (bi < buildList.length) {
    const [t, c, r] = buildList[bi++];
    const cost = { dart: 60, cannon: 100, frost: 75 }[t];
    if (d.gold < cost) { bi--; return; }
    await p.click('#tower-' + t);
    await clickCell(c, r);
    await p.waitForTimeout(150);
    d = await diag();
  }
}
await buildNext(await diag());
await p.click('#sign');
const t0 = Date.now();
let d, firstKillAt = null, longestStall = 0, lastProg = Date.now(), lastKills = 0, lastGold = 150;
for (let i = 0; i < 420; i++) {
  await p.waitForTimeout(1000);
  d = await diag();
  if (firstKillAt === null && d.kills > 0) firstKillAt = (Date.now() - t0) / 1000;
  if (d.kills !== lastKills || d.gold !== lastGold) { lastProg = Date.now(); lastKills = d.kills; lastGold = d.gold; }
  longestStall = Math.max(longestStall, (Date.now() - lastProg) / 1000);
  if (d.state === 'between') { await buildNext(d); await p.click('#sign').catch(() => {}); }
  if (d.state === 'over' || d.state === 'won') break;
}
const secs = (Date.now() - t0) / 1000;
note('competent: ' + secs.toFixed(0) + 's, state=' + d.state + ' attack=' + d.attack +
  ' attacksCleared=' + d.attacksCleared + ' kills=' + d.kills +
  ' gold=' + d.gold + ' flames=' + d.flames + ' towers=' + d.towers +
  ' firstKillAt=' + firstKillAt + 's longestStall=' + longestStall.toFixed(0) + 's' +
  ' frames=' + d.frame);
await p.screenshot({ path: out + '/bot-comp-end.png' });
await p.close();
await b.close();
note('errors: ' + errs.length);
if (errs.length) { errs.forEach(e => note('  ' + e)); throw new Error('errors during bot playtest'); }
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n');
console.log('BOT COMP OK');
