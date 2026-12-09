// Proof for step 6c, layer 3 (segments 05, 06): two places, own
// obstacles, four enemy types, mound split, frame rate.
// Run: node proof-places.mjs <abs path to this folder> <out folder>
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

// obstacles block building in their own place only
let obs = await p.evaluate(() => {
  TD.setState('place-1');
  const g = TD.game;
  return {
    p1_mushroom: TD.canBuild(g, 10, 2), p1_crack: TD.canBuild(g, 6, 2),
  };
});
note('place 1: mushroom cell buildable=' + obs.p1_mushroom + ' (want false), crack cell=' + obs.p1_crack + ' (want true)');
if (obs.p1_mushroom || !obs.p1_crack) throw new Error('place-1 obstacles wrong');
await p.evaluate(() => TD.setState('place-2'));
obs = await p.evaluate(() => {
  const g = TD.game;
  return { p2_crack: TD.canBuild(g, 6, 2), p2_mushroom: TD.canBuild(g, 10, 2) };
});
note('place 2: crack cell buildable=' + obs.p2_crack + ' (want false), mushroom cell=' + obs.p2_mushroom + ' (want true)');
if (obs.p2_crack || !obs.p2_mushroom) throw new Error('place-2 obstacles wrong');

// all four types in one frame, spread along the top path
await p.evaluate(() => {
  TD.setState('place-1');
  const g = TD.game;
  g.enemies = [];
  [['scuttler', 1.5], ['bulwark', 3.5], ['skitter', 5.5], ['mound', 7.5]].forEach(([type, col]) => {
    const e = TD.spawnEnemy(g, type, 1);
    e.x = col * 48; e.y = 1.5 * 48; e.wi = 1;
    g.enemies.push(e);
  });
});
await p.waitForTimeout(400);
await p.screenshot({ path: out + '/all-types-desktop.png' });

// mound splits into skitters, never scuttlers
const split = await p.evaluate(() => {
  const g = TD.game;
  g.enemies = [];
  const m = TD.spawnEnemy(g, 'mound', 5);
  m.x = 4 * 48; m.y = 1.5 * 48; m.wi = 1;
  g.enemies.push(m);
  TD.hurtEnemy(g, m, 9999, g.time);
  return g.enemies.filter(e => !e.dead).map(e => e.type).join(',');
});
note('mound split spawns: ' + split + ' (want skitter,skitter)');
if (split !== 'skitter,skitter') throw new Error('mound split wrong');

// place change: attack 5 swaps the palette with a wow
const wow = await p.evaluate(() => {
  const g = TD.game;
  TD.startAttack(g, 5);
  return { place: g.place, wow: g.placeWow, types: TD.typesForAttack(5).join(',') };
});
note('attack 5: place=' + wow.place + ' wow=' + wow.wow + ' types=' + wow.types);
if (wow.place !== 2 || wow.wow !== 1 || wow.types !== 'skitter,mound') throw new Error('place change wrong');
await p.waitForTimeout(500);
await p.screenshot({ path: out + '/ember-hollow-desktop.png' });

// frame rate with the largest group on screen (attack 8: 22 pests)
const fps = await p.evaluate(async () => {
  const g = TD.game;
  g.enemies = [];
  for (let i = 0; i < 15; i++) { const e = TD.spawnEnemy(g, 'skitter', 8); e.x = i * 30; e.y = 1.5 * 48; g.enemies.push(e); }
  for (let i = 0; i < 7; i++) { const e = TD.spawnEnemy(g, 'mound', 8); e.x = i * 70; e.y = 4.5 * 48; g.enemies.push(e); }
  const f0 = TD.diag.frame;
  await new Promise(r => setTimeout(r, 5000));
  return (TD.diag.frame - f0) / 5;
});
note('frame rate with 22 pests: ' + fps.toFixed(1) + ' fps (want >= 50)');
if (fps < 50) throw new Error('frame rate too low with the largest group');
await p.close();

// ---- mobile: all types in the Hollow ----
const m = await b.newPage({ viewport: { width: 390, height: 844 } });
m.on('pageerror', e => errs.push('mobile pageerror: ' + e));
m.on('console', e => { if (e.type() === 'error') errs.push('mobile console: ' + e.text()); });
await m.goto('file://' + dir + '/index.html');
await m.waitForTimeout(600);
await m.evaluate(() => {
  TD.setState('place-2');
  const g = TD.game;
  g.enemies = [];
  [['scuttler', 1.5], ['bulwark', 3.5], ['skitter', 5.5], ['mound', 7.5]].forEach(([type, col]) => {
    const e = TD.spawnEnemy(g, type, 5);
    e.x = col * 48; e.y = 1.5 * 48; e.wi = 1;
    g.enemies.push(e);
  });
});
await m.waitForTimeout(400);
await m.screenshot({ path: out + '/all-types-mobile.png' });
await m.close();
await b.close();
note('errors: ' + errs.length);
if (errs.length) { errs.forEach(e => note('  ' + e)); throw new Error('errors during proof'); }
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n');
console.log('PROOF OK');
