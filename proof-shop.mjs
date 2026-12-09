// Proof for step 6a, layer 1 (score and best + save + shop, rules 1, 9, 10).
// Run: node proof-shop.mjs <abs path to this folder> <out folder>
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
// real earning: build, start, kill — coins must grow from play
await p.click('#tower-dart');
await clickCell(5, 0);
await p.click('#sign');
await waitFor(() => TD.diag.kills > 0, 'first kill', 90);
const coinsEarned = await p.evaluate(() => TD.diag.coins);
note('coins earned from real play: ' + coinsEarned);
if (coinsEarned <= 0) throw new Error('kills paid no kept coins');
// grant coins for the shop UI test (setup only; earning proven above)
await p.evaluate(() => { TD.game.save.coins = 500; TD.writeSave(TD.game.save); });
// open the shop with real input (the bag icon, third HUD button)
await p.locator('#hud .icon-btn').nth(2).click();
await p.waitForTimeout(400);
await p.screenshot({ path: out + '/shop-desktop.png' });
const shopText = await p.locator('#overlay-shop').innerText();
note('shop shows: ' + JSON.stringify(shopText.slice(0, 200)));
// rule 10: what changes play and what changes looks sit in separate
// windows — the shop holds strength and the keep only
if (!shopText.includes('Tower strength') || !shopText.includes('The keep')) {
  throw new Error('shop sections missing');
}
if (shopText.includes('Tower looks') || shopText.includes('moss')) {
  throw new Error('looks leaked into the shop window');
}
// buy Dart +1 (first row button)
await p.locator('#shop-body .shop-row button').first().click();
await p.waitForTimeout(200);
let save = await p.evaluate(() => JSON.parse(localStorage.getItem('tower-defense-save-v1')));
note('after Dart +1: up.dart=' + save.up.dart + ' coins=' + save.coins);
if (save.up.dart !== 1 || save.coins !== 440) throw new Error('upgrade buy failed');
await p.click('#btn-close-shop');
await p.waitForTimeout(200);
// open Looks with real input (the palette icon, fourth HUD button)
await p.locator('#hud .icon-btn').nth(3).click();
await p.waitForTimeout(400);
await p.screenshot({ path: out + '/looks-desktop.png' });
const looksText = await p.locator('#overlay-looks').innerText();
note('looks shows: ' + JSON.stringify(looksText.slice(0, 160)));
if (!looksText.includes('moss') || !looksText.includes('ember') || !looksText.includes('brass')) {
  throw new Error('looks window lacks the skins');
}
// buy the moss skin (first row of the Looks window)
await p.locator('#looks-body .shop-row button').first().click();
await p.waitForTimeout(200);
save = await p.evaluate(() => JSON.parse(localStorage.getItem('tower-defense-save-v1')));
note('after moss skin: skin=' + save.skin + ' coins=' + save.coins);
if (save.skin !== 'moss' || save.coins !== 360) throw new Error('skin buy failed');
await p.click('#btn-close-looks');
await p.waitForTimeout(200);
if (await p.evaluate(() => TD.game.paused)) throw new Error('looks close did not resume');
// fail the run for real: one flame, a pest at the exit
await p.evaluate(() => {
  TD.game.flames = 1;
  var e = TD.spawnEnemy(TD.game, 'scuttler', 1);
  e.x = 10.6 * 48; e.y = 6.5 * 48; e.wi = 5;
  TD.game.enemies.push(e);
});
await waitFor(() => TD.diag.state === 'over', 'fail screen', 30);
await p.screenshot({ path: out + '/fail-with-score.png' });
const failText = await p.locator('#overlay-fail').innerText();
note('fail screen: ' + JSON.stringify(failText.slice(0, 220)));
if (!failText.includes('Score:') || !failText.includes('Best:') || !(/more coins to|You can buy/.test(failText))) {
  throw new Error('run-end screen lacks score/best/next-unlock');
}
// save survives a reload
await p.reload();
await p.waitForTimeout(600);
save = await p.evaluate(() => JSON.parse(localStorage.getItem('tower-defense-save-v1')));
note('after reload: up.dart=' + save.up.dart + ' skin=' + save.skin + ' coins=' + save.coins + ' best=' + save.best.score);
if (save.up.dart !== 1 || save.skin !== 'moss' || save.best.score <= 0) throw new Error('save did not survive reload');
// erase saved data: two presses within 3 s (rule 12), real input
await p.locator('#hud .icon-btn').nth(1).click(); // settings gear
await p.waitForTimeout(300);
await p.click('#btn-erase');
await p.waitForTimeout(200);
await p.click('#btn-erase');
await p.waitForTimeout(1200);
save = await p.evaluate(() => localStorage.getItem('tower-defense-save-v1'));
note('after erase: save=' + save);
if (save !== null) throw new Error('erase did not clear the save');
await p.close();

// ---- mobile shop ----
const m = await b.newPage({ viewport: { width: 390, height: 844 } });
m.on('pageerror', e => errs.push('mobile pageerror: ' + e));
m.on('console', e => { if (e.type() === 'error') errs.push('mobile console: ' + e.text()); });
await m.goto('file://' + dir + '/index.html');
await m.waitForTimeout(600);
await m.locator('#hud .icon-btn').nth(2).click();
await m.waitForTimeout(400);
await m.screenshot({ path: out + '/shop-mobile.png' });
await m.click('#btn-close-shop');
await m.waitForTimeout(200);
await m.locator('#hud .icon-btn').nth(3).click();
await m.waitForTimeout(400);
await m.screenshot({ path: out + '/looks-mobile.png' });
await m.close();
await b.close();
note('errors: ' + errs.length);
if (errs.length) { errs.forEach(e => note('  ' + e)); throw new Error('errors during proof'); }
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n');
console.log('PROOF OK');
