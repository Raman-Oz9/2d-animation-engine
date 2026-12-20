import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url); const { chromium } = require('playwright'); const here = path.dirname(fileURLToPath(import.meta.url));
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const jobs = JSON.parse(process.argv[3]); // [[i,yaw,ex,zoom],...]
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', e => console.log('PAGEERR', e.message));
await p.goto('file://' + path.join(here, 'facelab.html'));
let n = 0; for (const j of jobs) { const d = await p.evaluate(a => { labShot(...a); return cv.toDataURL('image/jpeg', 0.9); }, j); fs.writeFileSync(path.join(out, `l${String(n++).padStart(3, '0')}.jpg`), Buffer.from(d.split(',')[1], 'base64')); }
await b.close();
