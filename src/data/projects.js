import { asset, srcSet } from "../lib/asset.js";

export const filters = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-stack" },
  { id: "react", label: "React" },
  { id: "integration", label: "Integrations" },
];

export const projects = [
  {
    slug: "salon-booking",
    title: "Salon Booking Timișoara",
    category: "fullstack",
    categoryLabel: "Full-stack · Booking",
    year: "2026",
    summary:
      "A booking system for a bridal studio: real-time slot availability, email confirmations and an admin agenda on one screen.",
    bullets: [
      "Availability checked server-side inside a Postgres transaction with an advisory lock, so two clients can never take the same hour.",
      "Booking modal with a six-day calendar, field validation and an .ics file generated in the browser.",
      "Admin panel with JWT auth, search, daily statistics and cancellation that releases the slot again.",
    ],
    stack: ["React 19", "Vite", "Tailwind v4", "Express 5", "PostgreSQL", "JWT"],
    image: "salon-booking",
    secondary: "salon-admin",
    imageAlt: "Salon Booking Timișoara homepage with booking call to action",
    secondaryAlt: "Admin dashboard listing upcoming appointments",
    repo: "https://github.com/At1lla96/AppProgramariMachiaj",
  },
  {
    slug: "permalist",
    title: "Permalist",
    category: "fullstack",
    categoryLabel: "Full-stack · CRUD",
    year: "2025",
    summary:
      "A to-do list where every change is a real database write, not a tab that forgets everything on refresh.",
    bullets: [
      "Full create, edit and delete with POST–Redirect–GET, so the back button never corrupts state.",
      "Server-rendered EJS views with shared partials and one Postgres table behind them.",
      "Ships as a single Node process plus a database — cheap to host, nothing to babysit.",
    ],
    stack: ["Express", "EJS", "PostgreSQL", "Node.js"],
    image: "permalist",
    imageAlt: "Permalist to-do list interface",
    repo: null,
  },
  {
    slug: "weather",
    title: "Weather App",
    category: "integration",
    categoryLabel: "Integration · Server-rendered",
    year: "2025",
    summary:
      "A weather lookup that keeps the third-party API key on the server, where it belongs.",
    bullets: [
      "OpenWeather request proxied through Express, so the key never reaches the browser.",
      "City and country form with error states mapped to the real API response.",
      "Grid layout that still holds up with long city names and negative temperatures.",
    ],
    stack: ["Express 5", "EJS", "Axios", "OpenWeather API"],
    image: "weather",
    imageAlt: "Weather app result screen showing temperature, wind and humidity",
    repo: "https://github.com/At1lla96/WeatherApp",
  },
  {
    slug: "keep-notes",
    title: "Keep Notes",
    category: "react",
    categoryLabel: "React · UI",
    year: "2025",
    summary:
      "A note board built from MUI components: composer, card grid and delete flow, without a single custom design system.",
    bullets: [
      "Add and delete notes with predictable, immutable state updates.",
      "Reusable header, composer, card and footer components.",
      "MUI theming and icons instead of a hand-rolled CSS layer.",
    ],
    stack: ["React", "MUI", "Emotion", "Vite"],
    image: "keep-notes",
    imageAlt: "Keep Notes app with a note composer and note cards",
    repo: null,
  },
];

export const miniBuilds = [
  {
    slug: "drum-kit",
    title: "Drum Kit",
    summary: "Seven pads, real audio, no framework. Keyboard and pointer share one trigger.",
    stack: ["HTML", "CSS", "JS"],
    image: "drum-kit",
    imageAlt: "Drum Kit interface with seven letter pads",
    repo: "https://github.com/At1lla96/DrumKit",
  },
  {
    slug: "simon",
    title: "Simon Game",
    summary: "Sequence memory game with level tracking, animated playback and input locking.",
    stack: ["jQuery", "CSS"],
    image: "simon",
    imageAlt: "Simon Game with four coloured pads and level counter",
    repo: "https://github.com/At1lla96/SimonGame",
  },
  {
    slug: "dice",
    title: "Dice Game",
    summary: "Two dice, one click, instant winner. A single HTML file and no build step.",
    stack: ["HTML", "CSS", "JS"],
    image: "dice",
    imageAlt: "Dice Game with two rolled dice and a winner headline",
    repo: "https://github.com/At1lla96/Dice-Game",
  },
];

export const projectImage = (name, size = 1440) => asset(`work/${name}-${size}.webp`);
export const projectSrcSet = (name) => srcSet(name);
