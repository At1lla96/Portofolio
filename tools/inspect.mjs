/**
 * Headless Chrome inspector over CDP (no extra deps).
 * Usage: node tools/inspect.mjs <url> [width] [height]
 * Prints overflow offenders, then saves a full-page screenshot to tools/.cache/shots/full-<width>.png
 */
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const url = process.argv[2];
const width = Number(process.argv[3] ?? 390);
const height = Number(process.argv[4] ?? 844);
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PROFILE = path.resolve(`tools/.cache/cdp-${width}`);
const PORT = 9300 + (width % 100);

await mkdir(PROFILE, { recursive: true });
await mkdir(path.resolve("tools/.cache/shots"), { recursive: true });

const chrome = spawn(CHROME, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${PROFILE}`,
  `--window-size=${width},${height}`,
  "about:blank",
]);

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

for (let i = 0; i < 40; i += 1) {
  try {
    const ping = await fetch(`http://127.0.0.1:${PORT}/json/version`);
    if (ping.ok) break;
  } catch {}
  await wait(250);
}

const target = await (
  await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: "PUT" })
).json();

const ws = new WebSocket(target.webSocketDebuggerUrl);
let nextId = 1;
const pending = new Map();

const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = nextId++;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });

ws.addEventListener("message", (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(msg.error.message));
    else resolve(msg.result);
  }
});

await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width,
  height,
  deviceScaleFactor: 1,
  mobile: width < 600,
});
await send("Page.navigate", { url });
await wait(2500);

const expression = `(() => {
  const vw = document.documentElement.clientWidth;
  const offenders = [];
  for (const el of document.querySelectorAll("body *")) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.right > vw + 1 || r.left < -1) {
      let clipped = false;
      for (let p = el.parentElement; p; p = p.parentElement) {
        const s = getComputedStyle(p);
        if (s.overflowX === "hidden" || s.overflowX === "clip" || s.overflowX === "auto") { clipped = true; break; }
      }
      if (!clipped) offenders.push({
        tag: el.tagName.toLowerCase(),
        cls: String(el.className).slice(0, 90),
        left: Math.round(r.left),
        right: Math.round(r.right),
        width: Math.round(r.width),
      });
    }
  }
  return JSON.stringify({
    vw,
    scrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
    height: document.documentElement.scrollHeight,
    offenders: offenders.slice(0, 14),
  }, null, 2);
})()`;

const { result } = await send("Runtime.evaluate", { expression, returnByValue: true });
console.log(result.value);

const metrics = await send("Page.getLayoutMetrics");
const fullHeight = Math.ceil(metrics.cssContentSize.height);
await send("Emulation.setDeviceMetricsOverride", {
  width,
  height: Math.min(fullHeight, 12000),
  deviceScaleFactor: 1,
  mobile: width < 600,
});
await wait(400);
const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
const file = path.resolve(`tools/.cache/shots/full-${width}.png`);
await writeFile(file, Buffer.from(shot.data, "base64"));
console.log(`\nscreenshot: ${file}`);

ws.close();
chrome.kill();
