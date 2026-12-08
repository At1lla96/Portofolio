/**
 * Builds the image set: portrait, Salon screenshots, and the project cards.
 * Run: npm run images
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = path.resolve("public/work");
const PUBLIC = path.resolve("public");
const SHOTS = path.resolve("tools/shots");
const DOWNLOADS = "C:/Users/Bogdan Ogrin/Downloads";
const PP = "D:/Work/PP";

const PORTRAIT = path.join(DOWNLOADS, "ChatGPT Image Dec 8, 2026, 12_43_01 PM.png");

const CARD = { width: 1440, height: 900 };
const SMALL = { width: 720, height: 450 };

/** Warm the neutral studio grey so the portrait sits inside the espresso canvas. */
async function buildPortrait() {
  const warm = { r: 255, g: 122, b: 58, alpha: 0.5 };
  const base = sharp(PORTRAIT).resize(1100, 1100, { fit: "cover" }).modulate({ saturation: 0.94 });

  const composed = await base
    .composite([
      { input: { create: { width: 1100, height: 1100, channels: 4, background: warm } }, blend: "soft-light" },
    ])
    .linear(1.05, -7)
    .png()
    .toBuffer();

  const masked = await sharp(composed)
    .composite([
      {
        input: Buffer.from(
          '<svg width="1100" height="1100" xmlns="http://www.w3.org/2000/svg"><circle cx="550" cy="550" r="550" fill="#fff"/></svg>',
        ),
        blend: "dest-in",
      },
    ])
    .png()
    .toBuffer();

  // Baked edge fade: the photo melts into the espresso canvas instead of reading as a sticker.
  const vignette = Buffer.from(
    '<svg width="1100" height="1100" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><radialGradient id="g" cx="50%" cy="42%" r="62%">' +
      '<stop offset="52%" stop-color="#100c0a" stop-opacity="0"/>' +
      '<stop offset="100%" stop-color="#100c0a" stop-opacity="0.9"/>' +
      "</radialGradient></defs>" +
      '<circle cx="550" cy="550" r="550" fill="url(#g)"/></svg>',
  );

  const finished = await sharp(masked).composite([{ input: vignette }]).png().toBuffer();

  await sharp(finished).webp({ quality: 84 }).toFile(path.join(PUBLIC, "me.webp"));
  await sharp(finished).resize(560, 560).webp({ quality: 82 }).toFile(path.join(PUBLIC, "me-sm.webp"));
  console.log("portrait: me.webp + me-sm.webp");
}

async function writeCards(input, name, { crop } = {}) {
  let pipeline = sharp(input);
  if (crop) pipeline = pipeline.extract(crop);

  const big = pipeline
    .clone()
    .resize(CARD.width, CARD.height, { fit: "cover", position: "top" })
    .webp({ quality: 82, effort: 5 });

  const small = pipeline
    .clone()
    .resize(SMALL.width, SMALL.height, { fit: "cover", position: "top" })
    .webp({ quality: 78, effort: 5 });

  await big.toFile(path.join(OUT, `${name}-1440.webp`));
  await small.toFile(path.join(OUT, `${name}-720.webp`));
  console.log(`card: ${name}`);
}

await mkdir(OUT, { recursive: true });
await buildPortrait();

await writeCards(path.join(PP, "App-Programari/docs/preview-home.jpg"), "salon-booking", {
  crop: { left: 0, top: 0, width: 1440, height: 900 },
});
await writeCards(path.join(PP, "App-Programari/docs/preview-admin.jpg"), "salon-admin", {
  crop: { left: 0, top: 41, width: 1440, height: 900 },
});

// Tighter crops put the UI, not the empty page, inside the card frame.
await writeCards(path.join(SHOTS, "permalist.png"), "permalist", {
  crop: { left: 260, top: 0, width: 920, height: 575 },
});
await writeCards(path.join(SHOTS, "weather.png"), "weather");
await writeCards(path.join(SHOTS, "keep-notes.png"), "keep-notes", {
  crop: { left: 0, top: 0, width: 1200, height: 750 },
});

for (const name of ["drum-kit", "simon", "dice"]) {
  await writeCards(path.join(SHOTS, `${name}.png`), name);
}

console.log("done");
