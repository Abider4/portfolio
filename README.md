# Abyder Mifta — Portfolio (3-Tier Full Stack)

React (Vite) frontend, Express backend, and MySQL database, organized as a
classic three-tier architecture.

## Architecture

```
frontend/    Presentation tier — React + Vite SPA
backend/     Application tier  — Express API (routes → controllers → services → repositories)
database/    Data tier         — MySQL schema, seed data, and init runner
```

Request flow: browser → React UI → `/api/*` → Express routes → controllers →
services (business logic, bcrypt) → repositories (parameterized SQL) → MySQL.

### Backend layering

```
backend/src/
  server.js                  entry point, middleware, error mapping
  config/db.js              MySQL connection pool
  routes/        *.routes.js HTTP layer — mounting + rate limiting
  controllers/   *.js        request parsing, response shaping
  services/     *.js        business logic + validation (bcrypt lives here)
  repositories/  *.js        data access — SQL only
```

Each layer only talks to the one below it, so you can swap MySQL for another
database by rewriting only the repositories, or change business rules without
touching HTTP code.

## Prerequisites

- Node.js 18+
- MySQL 8 (running locally or reachable over the network)

## Setup

### 1. Database tier

```powershell
cd database
copy .env.example .env    # then edit DB credentials
npm install
npm run init              # creates portfolio_db, tables, seed data
```

### 2. Backend

```powershell
cd backend
copy .env.example .env    # same DB credentials
npm install
npm run dev               # http://localhost:5000
```

### 3. Frontend

```powershell
cd frontend
npm install
npm run dev               # http://localhost:5173, proxies /api to the backend
```

## API

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/health` | Liveness check |
| GET | `/api/portfolio` | Portfolio items (`?category=app` filters) |
| POST | `/api/contact` | Save a contact message (name, email, subject, message) |
| POST | `/api/auth/register` | Register (name, email, password ≥ 8, bcrypt-hashed) |
| POST | `/api/auth/login` | Login (bcrypt-verified, constant-time) |

## Database tables

- `users` (id, name, email, password_hash, created_at)
- `portfolio_items` (id, title, category, image, link, created_at)
- `contact_messages` (id, name, email, subject, message, created_at)

Schema and seed data live in `database/schema.sql` and `database/seed.sql`.

## Production build

```powershell
cd frontend
npm run build   # output in frontend/dist
```
