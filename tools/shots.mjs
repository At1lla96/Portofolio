/**
 * Captures real screenshots of the projects for the portfolio cards.
 * - Permalist + WeatherApp: EJS templates rendered with demo data, served over http.
 * - Drum Kit / Simon / Dice: static pages, served over http.
 * Output: tools/shots/*.png  (converted to WebP by tools/images.mjs)
 */
import { execFile } from "node:child_process";
import { createServer } from "node:http";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import ejs from "ejs";

const run = promisify(execFile);
const PP = "D:/Work/PP";
const OUT = path.resolve("tools/shots");
const CACHE = path.resolve("tools/.cache/chrome");
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 5178;
const BASE = `http://127.0.0.1:${PORT}`;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
};

async function inlineCss(html, cssFile) {
  const css = await readFile(cssFile, "utf8");
  return html.replace(/<link rel="stylesheet" href="[^"]*"\s*\/?>/, `<style>\n${css}\n</style>`);
}

async function renderApp() {
  await mkdir(OUT, { recursive: true });

  // --- Permalist (Express + EJS + Postgres) ---
  const todoViews = path.join(PP, "ToDoList/views");
  let todoHtml = await ejs.renderFile(
    path.join(todoViews, "index.ejs"),
    {
      listTitle: "Today",
      listItems: [
        { id: 1, title: "Ship the booking flow" },
        { id: 2, title: "Write the README" },
        { id: 3, title: "Review the pull request" },
      ],
    },
    { root: todoViews },
  );
  todoHtml = await inlineCss(todoHtml, path.join(PP, "ToDoList/public/styles/main.css"));
  await writeFile(path.join(OUT, "permalist.html"), todoHtml);
  await cp(path.join(PP, "ToDoList/public/assets"), path.join(OUT, "assets"), {
    recursive: true,
  }).catch(() => {});

  // --- WeatherApp (Express + EJS + OpenWeather) ---
  const weatherViews = path.join(PP, "WeatherApp/views");
  let weatherHtml = await ejs.renderFile(
    path.join(weatherViews, "currentWeather.ejs"),
    {
      data: {
        name: "Timișoara",
        sys: { country: "RO", sunrise: 1765000000, sunset: 1765035000 },
        weather: [{ main: "Clouds" }],
        main: { temp: 4.4, humidity: 81 },
        wind: { speed: 11 },
      },
    },
    { root: weatherViews },
  );
  weatherHtml = await inlineCss(weatherHtml, path.join(PP, "WeatherApp/public/styles/main.css"));
  await writeFile(path.join(OUT, "weather.html"), weatherHtml);
  await cp(path.join(PP, "WeatherApp/public/images"), path.join(OUT, "images"), {
    recursive: true,
  }).catch(() => {});

  // --- Static games ---
  await cp(path.join(PP, "DrumKit"), path.join(OUT, "drum-kit"), { recursive: true });
  await cp(path.join(PP, "SimonGame"), path.join(OUT, "simon"), { recursive: true });
  await cp(path.join(PP, "Dice-Game"), path.join(OUT, "dice"), { recursive: true });
}

function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const urlPath = decodeURIComponent(req.url.split("?")[0]);
      const filePath = path.join(OUT, urlPath === "/" ? "index.html" : urlPath);
      if (!filePath.startsWith(OUT)) {
        res.writeHead(403).end("no");
        return;
      }
      const data = await readFile(filePath);
      res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] ?? "application/octet-stream" });
      res.end(data);
    } catch {
      res.writeHead(404).end("not found");
    }
  });
  return new Promise((resolve) => server.listen(PORT, "127.0.0.1", () => resolve(server)));
}

async function shot(url, name, size = "1440,900") {
  const out = path.join(OUT, `${name}.png`);
  await run(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--window-size=${size}`,
      `--user-data-dir=${CACHE}`,
      "--virtual-time-budget=4000",
      "--allow-file-access-from-files",
      `--screenshot=${out}`,
      url,
    ],
    { timeout: 60000 },
  ).catch(async (error) => {
    console.error(`chrome failed for ${name}:`, error.message.split("\n")[0]);
  });
  console.log(`shot: ${name}.png`);
}

await mkdir(CACHE, { recursive: true });
await renderApp();
const server = await startServer();

await shot(`${BASE}/permalist.html`, "permalist");
await shot(`${BASE}/weather.html`, "weather");
await shot(`${BASE}/drum-kit/index.html`, "drum-kit");
await shot(`${BASE}/simon/index.html`, "simon");
await shot(`${BASE}/dice/index.html`, "dice");

server.close();
console.log("done");
