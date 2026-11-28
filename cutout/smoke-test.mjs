import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { chromium } from "playwright";

const root = resolve(process.cwd());
const mime = { ".html":"text/html", ".js":"text/javascript", ".css":"text/css", ".json":"application/json" };
const server = createServer(async (req,res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url,"http://localhost").pathname);
    let file = resolve(root, "." + pathname);
    if (!file.startsWith(root + sep) && file !== root) throw new Error("Invalid path");
    if ((await stat(file)).isDirectory()) file = resolve(file,"index.html");
    const data = await readFile(file);
    res.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404); res.end("Not found");
  }
});
await new Promise(resolveListen => server.listen(4173,"127.0.0.1",resolveListen));
const browser = await chromium.launch({ headless:true });
const page = await browser.newPage({ viewport:{width:1280,height:900}, deviceScaleFactor:1 });
const errors = [];
page.on("pageerror", error => errors.push(error.message));
page.on("console", message => { if(message.type()==="error") errors.push(message.text()); });
try {
  await page.goto("http://127.0.0.1:4173/cutout/", { waitUntil:"networkidle", timeout:60000 });
  await page.waitForFunction(() => window.__CUTOUT_STUDIO_READY__ === true, null, { timeout:30000 });
  await page.waitForSelector("#stage canvas");
  await page.waitForTimeout(1200);
  const initial = await page.locator("#stage canvas").evaluate(canvas => ({ width:canvas.width,height:canvas.height }));
  if (initial.width < 300 || initial.height < 180) throw new Error("Canvas did not render at a usable size");
  await page.screenshot({ path:"cutout-proof.png", fullPage:true });
  await page.getByRole("button", { name:"Wave" }).click();
  await page.waitForTimeout(700);
  const wavePressed = await page.getByRole("button", { name:"Wave" }).getAttribute("aria-pressed");
  if (wavePressed !== "true") throw new Error("Wave control did not activate");
  await page.screenshot({ path:"cutout-wave-proof.png", fullPage:true });
  if (errors.length) throw new Error("Browser errors: " + errors.join(" | "));
  console.log(JSON.stringify({ status:"passed", canvas:initial, waveControl:"passed", browserErrors:errors.length }));
} finally {
  await browser.close();
  await new Promise(resolveClose => server.close(resolveClose));
}
