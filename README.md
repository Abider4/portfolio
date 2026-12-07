# Abider Mifta — Portfolio

A fully static personal portfolio built with React + Vite, deployed on Vercel.
No backend. No database. No server required.

## Stack

- **React 18** + **Vite** — fast static build
- **React Router** — client-side project detail pages
- **@formspree/react** — contact form (endpoint: `xdezovbz`)
- **Bootstrap Icons** — icon set
- Custom CSS design system (dark theme, teal accent)

## Project structure

```
frontend/
  public/assets/     images, favicon, cv.pdf (add your own)
  src/
    components/      UI components and page sections
    data/            profile.js, projects.js  ← edit these to update content
    hooks/           useReveal, useSeo
    pages/           Home, ProjectDetails
    styles/          theme.css
  index.html
  vite.config.js
vercel.json          Vercel SPA deployment config
```

## Local development

```powershell
cd frontend
npm install
npm run dev        # http://localhost:5173
```

## Update content

| What | Where |
|---|---|
| Name, bio, skills, experience, services | `frontend/src/data/profile.js` |
| Projects | `frontend/src/data/projects.js` |
| Profile photo | `frontend/public/assets/img/profile.png` |
| CV PDF | `frontend/public/cv.pdf` (then set `VITE_CV_AVAILABLE=true`) |

## Deploy to Vercel

Push to `main` — Vercel auto-deploys via `vercel.json`.

Environment variables to set in Vercel dashboard:

| Variable | Value |
|---|---|
| `VITE_FORMSPREE_ID` | `xdezovbz` |
| `VITE_CV_AVAILABLE` | `true` (once cv.pdf is added) |
