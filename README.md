# Portofolio — Bogdan Ogrin

Personal portfolio landing page for full-stack web development work. Static site: React 19, Vite 8,
Tailwind CSS v4, no backend, deployed to GitHub Pages.

Live: <https://at1lla96.github.io/Portofolio/>

## Stack

| Area | Choice |
|---|---|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS v4 (`@theme` tokens in `src/index.css`) |
| Fonts | Anton + Inter Tight, self-hosted `.woff2` (latin + latin-ext) |
| Images | WebP, built with `sharp` (`tools/images.mjs`) |
| Contact | Web3Forms when a key is present, otherwise a pre-filled `mailto:` |
| Deploy | GitHub Actions → GitHub Pages |

No analytics, no cookies, no third-party requests at runtime.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173/Portofolio/
npm run build    # dist/
npm run preview  # serves dist/ at the same base path
```

The dev server serves the site under `/Portofolio/` because `vite.config.js` sets that base.
If you rename the repository, or move to `<user>.github.io` or a custom domain, build with:

```bash
VITE_BASE=/ npm run build
```

On Windows PowerShell: `$env:VITE_BASE="/"; npm run build`.

## Editing content

All copy lives in three files, not in components:

| File | What it holds |
|---|---|
| `src/data/site.js` | name, email, phone, links, nav, stack |
| `src/data/projects.js` | project cards, filters, mini builds |
| `src/data/services.js` | packages, prices, timelines, what is included |
| `src/data/process.js` | process steps and the trust band |

Adding a project: drop `<slug>-1440.webp` and `<slug>-720.webp` into `public/work/`, then add an
entry to `projects` with the same `image` slug.

## Images

`tools/images.mjs` rebuilds every image in `public/`:

- crops and warms the portrait (`me.webp`, `me-sm.webp`), masks it to a circle with a baked edge fade
- crops the two Salon Booking screenshots to 16:10
- converts the captured app screenshots in `tools/shots/` to WebP at 1440 and 720 px

```bash
npm run images
```

`tools/shots.mjs` re-captures the project screenshots with headless Chrome (Permalist and Weather
are EJS templates rendered with demo data, so no database or API key is needed):

```bash
node tools/shots.mjs
```

`tools/inspect.mjs` and `tools/measure.mjs` are QA helpers: overflow detection at a given width,
full-page screenshots, and image geometry.

## Contact form

Without `VITE_WEB3FORMS_KEY`, submitting the form opens the visitor's mail client with the message
pre-filled. With a key, it posts to Web3Forms and shows a real success or error state.

For GitHub Pages, add the key as a repository secret named `VITE_WEB3FORMS_KEY`
(Settings → Secrets and variables → Actions). The workflow passes it to the build.

## Deploy

1. Push to `main`.
2. Repository Settings → Pages → Source: **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes `dist/`.

## Structure

```
public/            fonts, favicon, og.jpg, robots, sitemap, work/ screenshots
src/components/    Nav, Hero, Marquee, About, Trust, Work, ProjectCard,
                   MiniBuilds, Services, Process, Contact, Footer, ui/
src/data/          site, projects, services, process
src/lib/           asset() helper for base-path-safe URLs
tools/             image pipeline, screenshot capture, QA helpers
```

## Licence

Code is public for review. The name, copy, photographs and project screenshots may not be reused
without permission.
