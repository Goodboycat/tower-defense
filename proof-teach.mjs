// Proof for the layer-2 teaching order (segment 15 steps 2-3):
// build hint first, sign hint after the first tower, neither for a
// returning player. Run: node proof-teach.mjs <dir> <out>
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
await p.waitForTimeout(700);
await p.screenshot({ path: out + '/teach-first.png' });
let signVisible = await p.evaluate(() => !document.getElementById('hint').classList.contains('hidden'));
note('first visit: sign hint visible=' + signVisible + ' (want false)');
if (signVisible) throw new Error('sign hint shows before the first tower');
// build one tower with real input
await p.click('#tower-dart');
const box = await p.locator('#c').boundingBox();
await p.mouse.click(box.x + (5 + 0.5) / 12 * box.width, box.y + (0 + 0.5) / 8 * box.height);
await p.waitForTimeout(400);
await p.screenshot({ path: out + '/teach-after-build.png' });
signVisible = await p.evaluate(() => !document.getElementById('hint').classList.contains('hidden'));
const taught = await p.evaluate(() => JSON.parse(localStorage.getItem('tower-defense-save-v1')).taught);
note('after build: sign hint visible=' + signVisible + ' taught=' + taught + ' (want true/true)');
if (!signVisible || !taught) throw new Error('sign hint did not appear after the first build');
// returning player: reload, no hints at all
await p.reload();
await p.waitForTimeout(700);
await p.screenshot({ path: out + '/teach-returning.png' });
signVisible = await p.evaluate(() => !document.getElementById('hint').classList.contains('hidden'));
note('returning: sign hint visible=' + signVisible + ' (want false)');
if (signVisible) throw new Error('returning player was taught again');
// quiet help: fail attack 1 twice, check the easing flag and weaker hp
await p.evaluate(() => {
  var s = JSON.parse(localStorage.getItem('tower-defense-save-v1'));
  s.failStreak = { attack: 1, n: 2 };
  localStorage.setItem('tower-defense-save-v1', JSON.stringify(s));
});
await p.reload();
await p.waitForTimeout(500);
const hp = await p.evaluate(() => {
  var g = TD.game;
  var e = TD.spawnEnemy(g, 'scuttler', 1);
  return e.hp;
});
note('attack-1 scuttler hp after two fails at attack 1: ' + hp + ' (want 27, 30 x 0.9)');
if (hp !== 27) throw new Error('quiet help did not ease attack 1');
await p.close();
await b.close();
note('errors: ' + errs.length);
if (errs.length) { errs.forEach(e => note('  ' + e)); throw new Error('errors during proof'); }
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n');
console.log('PROOF OK');
