# AI Checker & Text Humanizer: Frontend (React + Vite)

This is the web app for the AI Checker, Text Humanizer and Plagiarism Checker. It's built with React 19, Vite 6 and Tailwind CSS 4.

Backend API: [humanize-ai-checker-backend](https://github.com/Aadi100/humanize-ai-checker-backend)

## Features
- **AI Checker & Humanizer:** paste a draft to see the AI score from the server's detection model, passage-by-passage highlighting and style statistics. The humanizer rewrites the draft with an AI language model in a chosen tone and strength and shows the score before and after.
- **Plagiarism Checker:** compare an essay against up to 3 pasted or uploaded (`.txt`, `.md`) reference texts and/or the web. Matches are highlighted per source as exact, near-exact or partial. Clicking a sentence shows the matching source passage and a link to it.

`GET /api/capabilities` reports the detector state (`loading`, `ready`, `error`, `not_installed`), whether the humanizer and web search are configured; the UI shows the model status and enables buttons accordingly.

## Quick Start
Start the [backend](https://github.com/Aadi100/humanize-ai-checker-backend) on `http://127.0.0.1:8000` first, then:

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`. In development, Vite forwards `/api` to the backend.

## Production
Set your public origin in `.env` first. It's used for canonical URLs, Open Graph tags and `sitemap.xml`:
```
VITE_SITE_URL=https://yourdomain.com
```
Then build:
```powershell
npm run build
```
The build bundles the app, then **prerenders every page to static HTML** (`scripts/prerender.mjs`). Search engines and link previews get the full content and the right tags for each page without running JavaScript; React then takes over the page in the browser. Output:

| File | URL |
|---|---|
| `dist/index.html` | `/`: AI Checker & Humanizer |
| `dist/plagiarism-checker.html` | `/plagiarism-checker` |
| `dist/privacy.html` | `/privacy` |
| `dist/404.html` | served for unknown URLs with status 404 (`noindex`) |
| `dist/sitemap.xml`, `dist/robots.txt` | generated from the routes (the sitemap needs `VITE_SITE_URL`) |

Serve `dist/` with clean URLs (`/page` → `page.html`) and proxy `/api` to the backend. The backend repo's `deploy/nginx.conf.example` covers this, plus redirects to one canonical URL per page, gzip, caching and security headers.

### SEO
- Each page has its own title, meta description, H1, canonical URL, Open Graph and Twitter card tags, and JSON-LD structured data (`WebSite`, `WebApplication`, `FAQPage`, `BreadcrumbList`). All of it is defined in [`src/seo/site.js`](src/seo/site.js).
- Tool tabs and the footer use real `<a href>` links, so crawlers can follow them.
- `public/` holds the favicon, app icons, web manifest and the 1200×630 social preview image (`og-image.png`).
- To add a page, add it to `ROUTES` in `src/seo/site.js` and render it in `App.jsx`. The prerenderer and sitemap pick it up automatically.

### Optional visitor analytics
Copy `.env.example` to `.env` and set either:
* `VITE_CLOUDFLARE_BEACON_TOKEN` (Cloudflare Web Analytics, free and cookie-free), **or**
* `VITE_UMAMI_SCRIPT_URL` + `VITE_UMAMI_WEBSITE_ID` (Umami).

Vite checks these values, adds the script tag at build/dev time, and updates the Content-Security-Policy to allow it.
