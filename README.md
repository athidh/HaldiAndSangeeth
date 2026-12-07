# Haldi & Sangeeth — Anusmithin & Vijithra

Animated invitation for the Haldi and Sangeeth (Friday, 11 December 2026). React + Vite, deployed on Render as a static site.

## Run locally

Needs Node.js 22.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in dist/
```

## Edit

- Event details: `src/data.ts`
- Photos: `src/assets/photos/`

## Attendance

The "Mark your attendance" form sends replies to `https://anu-wedding-backend.onrender.com/api/celebrations/rsvp`.
They appear in the RSVP dashboard under **Haldi & Sangeeth** (Combined, Haldi or Sangeeth).

## Deploy

`render.yaml` defines a Render **Static Site**: build `npm ci && npm run build`, publish `dist/`.
In Render: New → Blueprint → pick this repository.
