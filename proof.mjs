// Proof for tower-defense, step 2 (pattern: workflow/shared/proof-loop.md).
// Run: node proof.mjs <abs path to this folder> <out folder>
// from a folder that has playwright (this VM: ~/workspace/qa/node_modules).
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
const url = 'file://' + dir + '/index.html';
const b = await chromium.launch();
const errs = [];
async function newPage(w, h) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  p.on('pageerror', e => errs.push('pageerror: ' + e));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  p.on('requestfailed', r => errs.push('requestfailed: ' + r.url()));
  await p.goto(url);
  await p.waitForTimeout(600);
  return p;
}
async function clickCell(p, c, r) {
  const box = await p.locator('#c').boundingBox();
  await p.mouse.click(box.x + (c + 0.5) / 12 * box.width, box.y + (r + 0.5) / 8 * box.height);
}
async function canvasColors(p) {
  return await p.evaluate(() => {
    const c = document.getElementById('c');
    const x = c.getContext('2d');
    const d = x.getImageData(0, 0, c.width, c.height).data;
    const set = new Set();
    for (let i = 0; i < d.length; i += 400) set.add(d[i] + ',' + d[i + 1] + ',' + d[i + 2]);
    return set.size;
  });
}

// ---- desktop 1280x720 ----
const p = await newPage(1280, 720);
const diag0 = await p.evaluate(() => TD.diag);
note('desktop initial: ' + JSON.stringify(diag0));
note('canvas colours: ' + await canvasColors(p));
await p.screenshot({ path: out + '/desktop-first-scene.png' });
// real input: pick Dart, build on a free cell (5,0 is above the path)
await p.click('#tower-dart');
await clickCell(p, 5, 0);
await p.waitForTimeout(300);
let d = await p.evaluate(() => TD.diag);
note('after build: towers=' + d.towers + ' gold=' + d.gold);
if (d.towers !== 1 || d.gold !== 100) throw new Error('build failed: ' + JSON.stringify(d));
// real input: tap the sign to begin (opening sweep, then attack 1)
await p.click('#sign');
await p.waitForTimeout(2600);
d = await p.evaluate(() => TD.diag);
note('after opening: state=' + d.state + ' attack=' + d.attack);
if (d.state !== 'playing' || d.attack !== 1) throw new Error('attack 1 did not start: ' + JSON.stringify(d));
await p.waitForTimeout(9000);
d = await p.evaluate(() => TD.diag);
note('attack 1, +9s: enemies=' + d.enemies + ' kills=' + d.kills + ' gold=' + d.gold + ' flames=' + d.flames);
if (d.kills < 1) throw new Error('bot scored nothing in attack 1');
await p.screenshot({ path: out + '/desktop-play.png' });
// keyboard: press 2 to choose Cannon, build at (5,2)
await p.keyboard.press('2');
await clickCell(p, 5, 2);
await p.waitForTimeout(300);
d = await p.evaluate(() => TD.diag);
note('after cannon: towers=' + d.towers + ' gold=' + d.gold);
if (d.towers !== 2) throw new Error('keyboard tower select/build failed');
// fail honestly: one flame left, wait for a leak, then restart with R
await p.evaluate(() => { TD.game.flames = 1; });
let failed = false;
for (let i = 0; i < 40; i++) {
  await p.waitForTimeout(1000);
  d = await p.evaluate(() => TD.diag);
  if (d.state === 'over') { failed = true; break; }
}
note('fail reached: ' + failed + ' state=' + d.state);
if (!failed) throw new Error('reckless run did not fail');
await p.screenshot({ path: out + '/desktop-fail.png' });
const t0 = Date.now();
await p.keyboard.press('r');
await p.waitForTimeout(300);
d = await p.evaluate(() => TD.diag);
note('restart: ' + (Date.now() - t0) + 'ms state=' + d.state + ' flames=' + d.flames + ' gold=' + d.gold);
if (d.state !== 'title' || d.flames !== 20) throw new Error('restart failed: ' + JSON.stringify(d));
await p.close();

// ---- mobile 390x844 ----
const m = await newPage(390, 844);
await m.screenshot({ path: out + '/mobile-first-scene.png' });
await m.click('#tower-frost');
await clickCell(m, 4, 3);
await m.waitForTimeout(300);
d = await m.evaluate(() => TD.diag);
note('mobile after build: towers=' + d.towers + ' gold=' + d.gold);
if (d.towers !== 1 || d.gold !== 75) throw new Error('mobile build failed');
await m.click('#sign');
await m.waitForTimeout(6000);
d = await m.evaluate(() => TD.diag);
note('mobile attack 1: state=' + d.state + ' enemies=' + d.enemies + ' kills=' + d.kills);
await m.screenshot({ path: out + '/mobile-play.png' });
await m.close();
await b.close();

note('console/page/request errors: ' + errs.length);
if (errs.length) { errs.forEach(e => note('  ' + e)); throw new Error('errors during proof'); }
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n');
console.log('PROOF OK');
