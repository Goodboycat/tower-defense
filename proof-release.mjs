// Release proof for step 8 (segment 17): load time, download size,
// frame time over a minute of the busiest play, memory, tab hide.
// Run: node proof-release.mjs <dir or URL> <out folder>
// dir may be a file path or an http(s) URL.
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
const url = dir.startsWith('http') ? dir : 'file://' + dir + '/index.html';
const b = await chromium.launch();
const errs = [];
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', e => errs.push('pageerror: ' + e));
p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
let bytes = 0, responses = 0;
p.on('response', async (r) => {
  responses++;
  try { const buf = await r.body(); bytes += buf.length; } catch (e) {}
});
const t0 = Date.now();
await p.goto(url, { waitUntil: 'load' });
const loadMs = Date.now() - t0;
note('load: ' + loadMs + ' ms, ' + responses + ' responses, ' + (bytes / 1024).toFixed(1) + ' KiB downloaded');
// download size from disk (the file:// response bodies under-report)
if (!dir.startsWith('http')) {
  const total = fs.readdirSync(dir + '/js').reduce((a, f) => a + fs.statSync(dir + '/js/' + f).size, 0)
    + fs.statSync(dir + '/index.html').size
    + (fs.existsSync(dir + '/assets/og.png') ? fs.statSync(dir + '/assets/og.png').size : 0);
  note('size on disk: ' + (total / 1024).toFixed(1) + ' KiB total (html + js + share image)');
}
await p.waitForTimeout(600);
const mem0 = await p.evaluate(() => performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : -1);

// busiest play: attack 8's full mix on screen, 60 s of frame samples.
// Towers are built first so the game stays alive, and the screen is
// topped back up to 23 pests every 5 s so the whole minute is busy.
await p.evaluate(() => { TD.game.save.taught = true; });
async function clickCell(c, r) {
  const box = await p.locator('#c').boundingBox();
  await p.mouse.click(box.x + (c + 0.5) / 12 * box.width, box.y + (r + 0.5) / 8 * box.height);
}
await p.click('#tower-dart'); await clickCell(5, 0);
await p.click('#tower-cannon'); await clickCell(6, 2);
await p.click('#tower-frost'); await clickCell(4, 3);
await p.evaluate(() => {
  const g = TD.game;
  g.state = 'playing'; g.attack = 8; g.attackActive = true; g.place = 2;
});
async function topUp() {
  await p.evaluate(() => {
    const g = TD.game;
    const alive = g.enemies.filter(e => !e.dead).length;
    const want = 23 - alive;
    for (let i = 0; i < want; i++) {
      const type = i % 3 === 0 ? 'mound' : (i % 3 === 1 ? 'skitter' : 'scuttler');
      const e = TD.spawnEnemy(g, type, 8);
      e.x = (i % 12) * 40; e.y = (1.5 + (i % 3) * 1.5) * 48;
      g.enemies.push(e);
    }
  });
}
await topUp();
const frames = [];
for (let i = 0; i < 60; i++) {
  await p.waitForTimeout(1000);
  if (i % 5 === 4) await topUp();
  if (i === 29) await p.screenshot({ path: out + '/release-busy-desktop.png' });
  frames.push(await p.evaluate(() => TD.diag.frame));
}
const perSec = [];
for (let i = 1; i < frames.length; i++) perSec.push(frames[i] - frames[i - 1]);
const avg = perSec.reduce((a, c) => a + c, 0) / perSec.length;
const worst = Math.min(...perSec);
note('frame time over 60 s of busiest play: avg ' + avg.toFixed(1) + ' fps, worst 1 s ' + worst + ' fps');
if (avg < 55) throw new Error('average frame rate below 55 fps in busiest play');

// tab hide: nothing may jump when the tab comes back (segment 17 step 6).
// game.time must not advance by the hidden duration: the frame step
// is capped at 0.05 s, so after 5 s hidden it advances by ~0.1 s, not 5 s.
await topUp();
await p.waitForTimeout(500);
const tBefore = await p.evaluate(() => TD.game.time);
// Stall the frame loop the way a hidden tab does: override
// requestAnimationFrame so no frame runs for 5 s, then resume it
// with the real clock 5 s ahead. The frame step is capped at
// 0.05 s, so game.time must advance by ~0.05 s, not 5 s.
// (Headless does not occlude pages, so CDP freeze and tab
// switching do not pause rAF here; this stalls it directly.)
await p.evaluate(() => {
  window.__realRAF = window.requestAnimationFrame.bind(window);
  window.__pending = null;
  window.requestAnimationFrame = (cb) => { window.__pending = cb; return 1; };
});
await p.waitForTimeout(5000);
await p.evaluate(() => {
  const cb = window.__pending;
  window.requestAnimationFrame = window.__realRAF;
  if (cb) cb(performance.now());
});
const tAfter = await p.evaluate(() => TD.game.time);
note('tab hide 5 s: game.time ' + tBefore.toFixed(2) + ' -> ' + tAfter.toFixed(2) + ' (want ~0.1 s, not 5 s)');
if (tAfter - tBefore > 1) throw new Error('game time jumped after the tab came back');

const mem1 = await p.evaluate(() => performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : -1);
note('JS heap: ' + mem0 + ' MiB at start, ' + mem1 + ' MiB after the busy minute');
await p.close();
await b.close();
note('errors: ' + errs.length);
if (errs.length) { errs.forEach(e => note('  ' + e)); throw new Error('errors during proof'); }
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n');
console.log('PROOF OK');
