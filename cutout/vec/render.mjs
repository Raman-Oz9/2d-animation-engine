// usage: node render.mjs <frames "all" | "12,300,..." > <outdir> [shard i/n]
import { createRequire } from 'module';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const tid = 'dispatch';
const timing = JSON.parse(fs.readFileSync(path.join(here, '../audio/' + tid + '/timing.json'), 'utf8'));
fs.writeFileSync(path.join(here, 'timing.js'), 'window.TIMING=' + JSON.stringify(timing) + ';');
const [, , spec, out, shard] = process.argv;
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', e => console.log('PAGEERR', e.message));
page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
await page.goto('file://' + path.join(here, 'index.html'));
await page.evaluate(() => document.fonts.load('40px Anton'));
const dur = await page.evaluate(() => window.R9_DURATION);
const FPS = +(process.env.FPS || 60); await page.evaluate(f => { window.FPS = f; }, FPS);
const total = Math.ceil(dur * FPS);
let frames = spec === 'mid' ? await page.evaluate(() => SH.map(s => Math.round((s.a + Math.min(s.b - s.a, 6) * 0.55) * window.FPS))) : spec === 'all' ? Array.from({ length: total }, (_, i) => i) : spec.split(',').map(Number);
if (shard) { const [i, n] = shard.split('/').map(Number); frames = frames.filter(f => f % n === i); }
const tst = process.env.TEST; if (tst) await page.evaluate(T => { window.TEST = +T; }, tst);
if (process.env.NOCAP) await page.evaluate(() => { window.NOCAP = 1; });
const dbg = process.env.DBG; if (dbg) await page.evaluate(d => { window.DBG = JSON.parse(d); }, dbg);
for (const fr of frames) {
  if (process.env.SKIP && fs.existsSync(path.join(out, `f${String(fr).padStart(5, "0")}.jpg`))) continue;
  const d = await page.evaluate(f => { renderFrame(f); return getJpeg(); }, fr);
  fs.writeFileSync(path.join(out, `f${String(fr).padStart(5, '0')}.jpg`), Buffer.from(d.split(',')[1], 'base64'));
}
console.log('done', frames.length, 'frames of', total);
await browser.close();
