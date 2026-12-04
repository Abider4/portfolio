# Abider Mifta — Portfolio (3-Tier Full Stack)

A professional developer portfolio built as a classic three-tier
application: React (Vite) presentation tier, Express application tier with
a layered architecture, and a MySQL data tier.

```
frontend/    React 18 + Vite — redesigned dark UI, project pages, admin dashboard
backend/     Express API — routes → controllers → services → repositories
database/    MySQL schema, seed data, and init runner
```

## Features

- **Public site**: Hero, About, Skills (categories, no fake percentages),
  Experience & Education timeline, Projects, Services, CV download, Contact.
- **Project details pages** at `/project/:slug`, database-driven.
- **Admin dashboard** at `/admin` (JWT-protected, bcrypt login):
  project CRUD, screenshot uploads, message management (read/unread/delete),
  profile management.
- **Honest content policy**: no invented stats, projects, or links; missing
  data shows clear empty states instead of fake content.
- **Security**: parameterized SQL, bcrypt hashing, JWT with role check,
  rate limiting, honeypot spam protection, Helmet, input validation on
  both client and server.

## Setup

### 1. Database (MySQL 8 required)

```powershell
cd database
copy .env.example .env    # set DB_PASSWORD, ADMIN_EMAIL, ADMIN_PASSWORD
npm install
npm run init              # creates schema + seed projects + admin user
```

### 2. Backend

```powershell
cd backend
copy .env.example .env    # set DB credentials and a strong JWT_SECRET
npm install
npm run dev               # http://localhost:5000
```

### 3. Frontend

```powershell
cd frontend
npm install
npm run dev               # http://localhost:5173 (proxies /api to :5000)
```

## To configure later (clearly marked, not faked)

| Item | How |
| --- | --- |
| CV PDF | Place `cv.pdf` in `frontend/public/` — the Download CV button activates automatically |
| LinkedIn URL | Set it in the admin Profile tab (left blank until you have a profile) |
| Project screenshots | Upload via the admin Projects form (stored in `backend/uploads/`) |
| GitHub / demo links per project | Fill in the admin project form — buttons only render when a URL exists |

## API

| Method | Route | Auth | Description |
| --- | --- | --- | --- |
| GET | `/api/health` | — | Liveness |
| GET | `/api/profile` | — | Site profile |
| PUT | `/api/profile` | admin | Update profile |
| GET | `/api/projects` | — | Visible projects |
| GET | `/api/projects/:slug` | — | One project (details page) |
| POST | `/api/contact` | — | Save message (honeypot + rate limit) |
| POST | `/api/auth/login` | — | Admin login → JWT |
| GET/POST/PUT/DELETE | `/api/admin/projects*` | admin | Project CRUD |
| POST | `/api/admin/upload` | admin | Screenshot upload (jpg/png/webp/gif, 5 MB) |
| GET/PATCH/DELETE | `/api/contact/:id*` | admin | Message management |
| GET | `/sitemap.xml` | — | Dynamic sitemap with project slugs |

There is **no public registration**; the only account is the admin created
by `database/initDb.js` from the `ADMIN_EMAIL`/`ADMIN_PASSWORD` env vars.

## Production

```powershell
cd frontend
npm run build   # output in frontend/dist
```

Serve `dist/` with any static host configured for SPA fallback
(all routes rewrite to `index.html`), and run the backend behind HTTPS.
