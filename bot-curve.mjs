// Bot measurement for step 6b (segment 15 step 10): three bots to
// their end states, compared against the curve in design/difficulty.md.
// Run: node bot-curve.mjs <abs path to this folder> <out folder>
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

async function newPage() {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  p.on('pageerror', e => errs.push('pageerror: ' + e));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + dir + '/index.html');
  await p.waitForTimeout(500);
  return p;
}
async function clickCell(p, c, r) {
  const box = await p.locator('#c').boundingBox();
  await p.mouse.click(box.x + (c + 0.5) / 12 * box.width, box.y + (r + 0.5) / 8 * box.height);
}
async function diag(p) { return await p.evaluate(() => TD.diag); }
async function playToEnd(p, onBetween, maxSecs) {
  const t0 = Date.now();
  let d;
  for (let i = 0; i < maxSecs; i++) {
    await p.waitForTimeout(1000);
    d = await diag(p);
    if (d.state === 'between') { if (onBetween) await onBetween(d); await p.click('#sign').catch(() => {}); }
    if (d.state === 'over' || d.state === 'won') break;
  }
  return { d, secs: (Date.now() - t0) / 1000 };
}

// ---- No-build: starts attacks, never builds. ----
{
  const p = await newPage();
  await p.click('#sign');
  const { d, secs } = await playToEnd(p, null, 180);
  note('no-build: ' + secs.toFixed(0) + 's, state=' + d.state + ' attack=' + d.attack +
    ' kills=' + d.kills + ' flames=' + d.flames);
  await p.close();
}

// ---- Random: random tower, random cell, then plays on. ----
{
  const p = await newPage();
  const types = ['dart', 'cannon', 'frost'];
  for (let i = 0; i < 12; i++) {
    const t = types[Math.floor(Math.random() * 3)];
    await p.click('#tower-' + t).catch(() => {});
    await clickCell(p, Math.floor(Math.random() * 12), Math.floor(Math.random() * 8));
    await p.waitForTimeout(200);
  }
  await p.click('#sign');
  const { d, secs } = await playToEnd(p, null, 300);
  note('random: ' + secs.toFixed(0) + 's, state=' + d.state + ' attack=' + d.attack +
    ' attacksCleared=' + d.attacksCleared + ' kills=' + d.kills +
    ' flames=' + d.flames + ' towers=' + d.towers);
  await p.close();
}

// ---- Competent: kill-zone at the bends, plays all 8 attacks. ----
{
  const p = await newPage();
  const buildList = [
    ['dart', 5, 0], ['cannon', 5, 2], ['frost', 4, 3],
    ['dart', 7, 0], ['dart', 3, 5], ['cannon', 7, 5],
    ['frost', 8, 0], ['dart', 1, 5], ['cannon', 3, 2],
    ['frost', 10, 5], ['dart', 8, 3], ['dart', 5, 5],
  ];
  let bi = 0;
  async function buildNext(d) {
    while (bi < buildList.length) {
      const [t, c, r] = buildList[bi++];
      const cost = { dart: 50, cannon: 100, frost: 75 }[t];
      if (d.gold < cost) { bi--; return; }
      await p.click('#tower-' + t);
      await clickCell(p, c, r);
      await p.waitForTimeout(150);
      d = await diag(p);
    }
  }
  await buildNext(await diag(p));
  await p.click('#sign');
  const t0 = Date.now();
  let firstKillAt = null, longestStall = 0, lastProg = Date.now(), lastKills = 0, lastGold = 150;
  const { d, secs } = await playToEnd(p, async (dd) => {
    if (firstKillAt === null && dd.kills > 0) firstKillAt = (Date.now() - t0) / 1000;
    if (dd.kills !== lastKills || dd.gold !== lastGold) { lastProg = Date.now(); lastKills = dd.kills; lastGold = dd.gold; }
    longestStall = Math.max(longestStall, (Date.now() - lastProg) / 1000);
    await buildNext(dd);
  }, 420);
  note('competent: ' + secs.toFixed(0) + 's, state=' + d.state + ' attack=' + d.attack +
    ' attacksCleared=' + d.attacksCleared + ' kills=' + d.kills +
    ' gold=' + d.gold + ' flames=' + d.flames + ' towers=' + d.towers +
    ' firstKillAt=' + firstKillAt + 's longestStall=' + longestStall.toFixed(0) + 's' +
    ' frames=' + d.frame);
  await p.screenshot({ path: out + '/bot-curve-competent-end.png' });
  await p.close();
}

await b.close();
note('errors: ' + errs.length);
if (errs.length) { errs.forEach(e => note('  ' + e)); throw new Error('errors during bot playtest'); }
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n');
console.log('BOT CURVE OK');
