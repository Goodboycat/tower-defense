// Bot playtest for step 4 (proof-loop bot playtest + fun checks).
// Three bots, all real input: competent, random, no-build.
// Run: node bot.mjs <abs path to this folder> <out folder>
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

// ---- Bot C: no-build. Starts attacks, never builds. ----
{
  const p = await newPage();
  await p.click('#sign');
  const t0 = Date.now();
  let d;
  for (let i = 0; i < 120; i++) {
    await p.waitForTimeout(1000);
    d = await diag(p);
    if (d.state === 'over' || d.state === 'won') break;
    if (d.state === 'between') await p.click('#sign').catch(() => {});
  }
  note('no-build bot: ' + ((Date.now() - t0) / 1000).toFixed(0) + 's, state=' + d.state +
    ' kills=' + d.kills + ' attacksCleared=' + d.attacksCleared + ' flames=' + d.flames);
  if (d.kills !== 0) throw new Error('no-build bot scored — the verb can be skipped');
  if (d.state !== 'over') throw new Error('no-build bot did not fail');
  await p.close();
}

// ---- Bot B: random. Random tower, random cell, for 60 s. ----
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
  const t0 = Date.now();
  let d, scored = false;
  for (let i = 0; i < 60; i++) {
    await p.waitForTimeout(1000);
    d = await diag(p);
    if (d.kills > 0) { scored = true; break; }
    if (d.state === 'over') break;
  }
  note('random bot: ' + ((Date.now() - t0) / 1000).toFixed(0) + 's, scored=' + scored +
    ' kills=' + d.kills + ' towers=' + d.towers);
  if (!scored) throw new Error('random bot scored nothing in the first minute');
  await p.close();
}

// ---- Bot A: competent. Builds a kill-zone, plays to attack 4 or fail. ----
{
  const p = await newPage();
  const buildList = [
    ['dart', 5, 0], ['cannon', 5, 2], ['frost', 4, 3],
    ['dart', 7, 0], ['dart', 3, 5], ['cannon', 7, 5],
    ['frost', 8, 0], ['dart', 1, 5],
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
  let d, lastProg = Date.now(), lastKills = 0, lastGold = 150, longestStall = 0;
  let firstKillAt = null;
  for (let i = 0; i < 300; i++) {
    await p.waitForTimeout(1000);
    d = await diag(p);
    if (firstKillAt === null && d.kills > 0) firstKillAt = (Date.now() - t0) / 1000;
    if (d.kills !== lastKills || d.gold !== lastGold) { lastProg = Date.now(); lastKills = d.kills; lastGold = d.gold; }
    longestStall = Math.max(longestStall, (Date.now() - lastProg) / 1000);
    if (d.state === 'between') {
      await buildNext(d);
      await p.click('#sign').catch(() => {});
    }
    if (d.state === 'over' || d.state === 'won') break;
    if (d.attacksCleared >= 4) break;
  }
  const secs = (Date.now() - t0) / 1000;
  note('competent bot: ' + secs.toFixed(0) + 's, state=' + d.state +
    ' attacksCleared=' + d.attacksCleared + ' kills=' + d.kills +
    ' gold=' + d.gold + ' flames=' + d.flames + ' towers=' + d.towers +
    ' firstKillAt=' + firstKillAt + 's longestStall=' + longestStall.toFixed(0) + 's' +
    ' frames=' + d.frame);
  if (d.kills < 1) throw new Error('competent bot scored nothing');
  if (longestStall > 12) throw new Error('stall over 12 s with no progress');
  await p.screenshot({ path: out + '/bot-competent-end.png' });
  await p.close();
}

await b.close();
note('errors: ' + errs.length);
if (errs.length) { errs.forEach(e => note('  ' + e)); throw new Error('errors during bot playtest'); }
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n');
console.log('BOT OK');
