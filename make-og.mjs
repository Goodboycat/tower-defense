// Share image for step 8 (segment 17 step 11): a real screenshot of
// active play at 1280x720, written to assets/og.png.
// Run: node make-og.mjs <abs path to this folder>
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); }
catch { ({ chromium } = require('/home/hatch/workspace/qa/node_modules/playwright')); }

const dir = process.argv[2];
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto('file://' + dir + '/index.html');
await p.waitForTimeout(500);
async function clickCell(c, r) {
  const box = await p.locator('#c').boundingBox();
  await p.mouse.click(box.x + (c + 0.5) / 12 * box.width, box.y + (r + 0.5) / 8 * box.height);
}
await p.click('#tower-dart');
await clickCell(5, 0);
await p.click('#tower-cannon');
await clickCell(6, 2);
await p.click('#sign');
await p.waitForTimeout(9000);
await p.screenshot({ path: dir + '/assets/og.png' });
await b.close();
console.log('OG OK');
