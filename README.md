# AI Checker & Text Humanizer: Frontend (React + Vite)

This is the web app for the AI Checker, Text Humanizer and Plagiarism Checker. It's built with React 19, Vite 6 and Tailwind CSS 4.

Backend API: [humanize-ai-checker-backend](https://github.com/Aadi100/humanize-ai-checker-backend)

## Features
- **AI Checker & Humanizer:** paste a draft to see its AI-signal score, highlighted sentences with the reasons each was flagged, and style metrics. It can rewrite the draft in Fast Polish, Smart AI or Offline AI mode, with a choice of tone and strength, and shows the score before and after.
- **Plagiarism Checker:** compare an essay against up to 3 pasted or uploaded (`.txt`, `.md`) reference texts and/or the web. Matches are highlighted per source as exact, near-exact or partial. Clicking a sentence shows the matching source passage and a link to it.

Server-dependent options (Smart AI, Offline AI, Deep Scan, web search) turn on automatically when the backend reports them as configured, through `GET /api/capabilities`.

## Quick Start
Start the [backend](https://github.com/Aadi100/humanize-ai-checker-backend) on `http://127.0.0.1:8000` first, then:

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`. In development, Vite forwards `/api` to the backend.

## Production
```powershell
npm run build
```
Serve `dist/` and proxy `/api` to the backend with a reverse proxy. The backend repo has an example nginx config in `deploy/nginx.conf.example`.

### Optional visitor analytics
Copy `.env.example` to `.env` and set either:
* `VITE_CLOUDFLARE_BEACON_TOKEN` (Cloudflare Web Analytics, free and cookie-free), **or**
* `VITE_UMAMI_SCRIPT_URL` + `VITE_UMAMI_WEBSITE_ID` (Umami).

Vite checks these values, adds the script tag at build/dev time, and updates the Content-Security-Policy to allow it.
