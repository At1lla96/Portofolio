import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const url = process.argv[2];
const width = Number(process.argv[3] ?? 1440);
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PROFILE = path.resolve(`tools/.cache/measure-${width}`);
const PORT = 9411;

await mkdir(PROFILE, { recursive: true });
const chrome = spawn(CHROME, [
  "--headless=new",
  "--disable-gpu",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${PROFILE}`,
  `--window-size=${width},900`,
  "about:blank",
]);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
for (let i = 0; i < 40; i += 1) {
  try {
    if ((await fetch(`http://127.0.0.1:${PORT}/json/version`)).ok) break;
  } catch {}
  await wait(250);
}
const target = await (
  await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: "PUT" })
).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
let id = 1;
const pending = new Map();
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const mid = id++;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    const p = pending.get(m.id);
    pending.delete(m.id);
    m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result);
  }
});
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url });
await wait(2500);

const expr = `(() => { const d = document.querySelector('.display-xl'); const r = d.getBoundingClientRect(); const cs = getComputedStyle(d); return JSON.stringify({vw: innerWidth, font: cs.fontSize, family: cs.fontFamily, w: Math.round(r.width), h: Math.round(r.height), lineHeight: cs.lineHeight, dpr: devicePixelRatio}, null, 1); })()`;
const { result } = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
console.log(result.value);
ws.close();
chrome.kill();
