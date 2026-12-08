import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";
const url = process.argv[2], width = Number(process.argv[3] ?? 768);
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PROFILE = path.resolve(`tools/.cache/m2-${width}`), PORT = 9433;
await mkdir(PROFILE, { recursive: true });
const chrome = spawn(CHROME, ["--headless=new","--disable-gpu",`--remote-debugging-port=${PORT}`,`--user-data-dir=${PROFILE}`,`--window-size=${width},900`,"about:blank"]);
const wait = (ms) => new Promise(r => setTimeout(r, ms));
for (let i=0;i<40;i++){ try { if ((await fetch(`http://127.0.0.1:${PORT}/json/version`)).ok) break; } catch {} await wait(250); }
const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`,{method:"PUT"})).json();
const ws = new WebSocket(t.webSocketDebuggerUrl);
let id=1; const p=new Map();
const send=(m,params={})=>new Promise((res,rej)=>{const i=id++;p.set(i,{res,rej});ws.send(JSON.stringify({id:i,method:m,params}))});
ws.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.id&&p.has(m.id)){const q=p.get(m.id);p.delete(m.id);m.error?q.rej(new Error(m.error.message)):q.res(m.result)}});
await new Promise(r=>ws.addEventListener("open",r,{once:true}));
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:false});
await send("Page.navigate",{url});
await wait(2500);
const expr = `(() => {
  const spans = [...document.querySelectorAll('.display-xl span')];
  const out = spans.map(s => { const r = document.createRange(); r.selectNodeContents(s); const b = r.getBoundingClientRect(); return { text: s.textContent, left: Math.round(b.left), right: Math.round(b.right), w: Math.round(b.width) }; });
  const img = document.querySelector('img[alt^="Portrait"]').getBoundingClientRect();
  return JSON.stringify({ vw: innerWidth, spans: out, portrait: { left: Math.round(img.left), right: Math.round(img.right), w: Math.round(img.width) }, overlap: out.some(s => s.right > img.left) }, null, 1);
})()`;
const { result } = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
console.log(result.value);
ws.close(); chrome.kill();
