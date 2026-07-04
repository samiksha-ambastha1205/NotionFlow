# NotionFlow

A modern personal workspace application where notes live in **workspaces** and **nested pages**. Built as a full-stack, production-shaped project: typed end to end, cleanly layered on the backend, and designed to feel like a small SaaS product rather than a CRUD demo.
TRY IT ON : https://notionflow-7x6m.onrender.com/

> **Design inspiration:** Linear, Arc Browser, Craft Docs — soft neutral surfaces, an indigo accent, rounded cards, and light/dark mode throughout.

---

## 1. Project Overview

| | |
|---|---|
| **Frontend** | React 18 + TypeScript, Tailwind CSS, React Router, Axios |
| **Backend** | Node.js + Express + TypeScript |
| **Database** | PostgreSQL (Neon-ready) via Prisma ORM |
| **Auth** | JWT + bcrypt, protected routes on both tiers |
| **Validation** | Zod schemas on every mutating endpoint |
| **Testing** | Postman collection covering every route |
| **Deploy target** | Vercel (frontend) · Render (backend) · Neon (database) |

### Core features

- Email/password auth with hashed passwords and JWT sessions
- Profile view/edit + change password
- Workspaces: create, rename, delete, list
- Pages: create, edit, delete, nested (parent → children) pages
- Favorites, archive/restore, full-text-ish search (title + content)
- Dashboard: recent pages, favorites, workspace summary, totals
- Light/dark mode, empty states, loading skeletons, responsive layout

---

## 2. Architecture

```
┌────────────────┐        HTTPS / JSON        ┌─────────────────────┐        SQL        ┌────────────┐
│  React (Vite)   │ ─────────────────────────▶ │   Express API        │ ─────────────────▶ │ PostgreSQL │
│  Tailwind CSS   │ ◀───────────────────────── │   (TypeScript)       │ ◀───────────────── │  (Neon)    │
└────────────────┘        JWT Bearer           └─────────────────────┘     Prisma ORM     └────────────┘
```

**Backend layering** (`controllers → services → Prisma`):

- **Routes** wire URLs to controllers and attach `requireAuth` / `validate` middleware.
- **Controllers** are thin: parse `req`, call a service, send a typed response.
- **Services** hold all business logic and every Prisma query — the only layer that talks to the database.
- **Middleware** centralizes auth, Zod validation, and error handling so controllers never repeat try/catch boilerplate.
- **Validators** are Zod schemas shared between `body`/`params`/`query`.

This separation means services are unit-testable without spinning up Express, and controllers stay readable.

---

## 3. Folder Structure

```
notionflow/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma        # Users, Workspaces, Pages, Favorites
│   │   └── seed.ts              # Demo data
│   ├── src/
│   │   ├── config/              # env.ts, prisma.ts
│   │   ├── controllers/         # auth, profile, workspace, page, favorite, search, dashboard
│   │   ├── services/            # business logic + Prisma queries
│   │   ├── middleware/          # auth, validate, error handling
│   │   ├── validators/          # Zod schemas
│   │   ├── routes/              # Express routers, one per resource
│   │   ├── utils/               # ApiError, asyncHandler, jwt, hash, apiResponse
│   │   ├── types/                # shared TS types
│   │   ├── app.ts               # Express app (middleware, routes)
│   │   └── server.ts            # process entrypoint
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── api/                 # one Axios module per resource
│   │   ├── components/          # Sidebar, Navbar, PageCard, EmptyState, skeletons…
│   │   ├── context/AuthContext.tsx
│   │   ├── hooks/useTheme.ts
│   │   ├── pages/                # Landing, Login, Signup, Dashboard, Workspaces, PageEditor…
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── tailwind.config.js
│   └── package.json
├── postman/
│   └── NotionFlow.postman_collection.json
└── README.md
```

---

## 4. Database & ER Diagram

```
┌──────────────┐        ┌────────────────┐        ┌──────────────┐
│    User      │1      *│   Workspace    │1      *│     Page     │
├──────────────┤◀───────├────────────────┤◀───────├──────────────┤
│ id (PK)      │        │ id (PK)        │        │ id (PK)      │
│ name         │        │ name           │        │ title        │
│ email (uniq) │        │ emoji          │        │ content      │
│ passwordHash │        │ ownerId (FK)   │        │ icon         │
│ avatarColor  │        │ createdAt      │        │ status       │
│ createdAt    │        │ updatedAt      │        │ workspaceId  │(FK)
└──────┬───────┘        └────────────────┘        │ authorId     │(FK)
       │                                            │ parentId     │(FK → Page.id, self-relation)
       │1                                           │ archivedAt   │
       │                                            │ createdAt    │
       │*                                           │ updatedAt    │
┌──────▼───────┐        ┌────────────────┐        └──────┬───────┘
│  Favorite    │*      1│                │                │*
├──────────────┤◀───────┴────────────────┴────────────────┘
│ id (PK)      │
│ userId (FK)  │
│ pageId (FK)  │
│ createdAt    │
│ @@unique([userId, pageId])
└──────────────┘
```

**Design decisions**

- **Nested pages** use a self-relation (`Page.parentId → Page.id`) instead of a separate closure table — simple to query one level deep, which covers the product's actual UI (parent + direct children).
- **Archiving** is a `status` enum (`ACTIVE` / `ARCHIVED`) + `archivedAt` timestamp on `Page`, not a separate `ArchivedPages` table. Moving rows between tables on every archive/restore would break foreign keys from `Favorite` and child `Page` rows; a status flag keeps the row (and its relations) stable while still letting the archive view filter cheaply via an index on `status`.
- **Favorites** is a join table (`userId`, `pageId`) with a composite unique constraint, so favoriting is per-user and idempotent (`upsert`).
- **Cascade deletes**: deleting a `User` removes their workspaces, pages, and favorites; deleting a `Workspace` removes its pages; deleting a `Page` removes its children and favorites referencing it.
- **Indexes**: `email` (login lookups), `ownerId`/`authorId`/`workspaceId`/`parentId` (join and ownership checks), `status` and `title` (archive filtering and search).

---

## 5. API Documentation

All endpoints are prefixed with `/api`. Protected routes require `Authorization: Bearer <token>`. Every response is shaped as:

```json
// success
{ "success": true, "data": { ... }, "message": "optional" }
// error
{ "success": false, "message": "...", "errors": { "field": ["..."] } }
```

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/auth/signup` | – | Create account, returns `{ user, token }` |
| POST | `/auth/login` | – | Log in, returns `{ user, token }` |
| GET | `/profile` | ✅ | Get current user |
| PATCH | `/profile` | ✅ | Update name / avatar color |
| POST | `/profile/change-password` | ✅ | Change password |
| POST | `/workspaces` | ✅ | Create workspace |
| GET | `/workspaces` | ✅ | List my workspaces |
| GET | `/workspaces/:id` | ✅ | Get workspace + top-level pages |
| PATCH | `/workspaces/:id` | ✅ | Rename / re-icon workspace |
| DELETE | `/workspaces/:id` | ✅ | Delete workspace (cascades) |
| POST | `/pages` | ✅ | Create page (optionally nested via `parentId`) |
| GET | `/pages/archived` | ✅ | List archived pages |
| GET | `/pages/:id` | ✅ | Get page + children + favorite state |
| PATCH | `/pages/:id` | ✅ | Edit title/content/icon/parent |
| DELETE | `/pages/:id` | ✅ | Delete page (cascades to children) |
| POST | `/pages/:id/archive` | ✅ | Archive a page |
| POST | `/pages/:id/restore` | ✅ | Restore an archived page |
| GET | `/favorites` | ✅ | List favorited pages |
| POST | `/favorites` | ✅ | Favorite a page (`{ pageId }`) |
| DELETE | `/favorites/:pageId` | ✅ | Unfavorite a page |
| GET | `/search?q=` | ✅ | Search my pages by title/content |
| GET | `/dashboard` | ✅ | Recent pages, favorites, workspace summary, totals |
| GET | `/health` | – | Liveness check |

A ready-to-import collection with all of the above (and a login script that auto-captures the JWT) is at `postman/NotionFlow.postman_collection.json`.

---

## 6. Installation

### Prerequisites
- Node.js 18+
- A PostgreSQL database (a free [Neon](https://neon.tech) instance works well)

### Backend

```bash
cd backend
cp .env.example .env      # fill in DATABASE_URL and JWT_SECRET
npm install
npm run prisma:migrate    # creates tables from schema.prisma
npm run prisma:seed       # optional: demo@notionflow.dev / Password123!
npm run dev                # starts on http://localhost:4000
```

### Frontend

```bash
cd frontend
cp .env.example .env      # VITE_API_URL=http://localhost:4000/api
npm install
npm run dev                # starts on http://localhost:5173
```

---

## 7. Environment Variables

**backend/.env**

| Variable | Description |
|---|---|
| `PORT` | API port (default `4000`) |
| `NODE_ENV` | `development` \| `production` |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Long random string used to sign tokens |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `7d` |
| `CLIENT_ORIGIN` | Frontend origin for CORS, e.g. `http://localhost:5173` |

**frontend/.env**

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the backend API, e.g. `http://localhost:4000/api` |

---

## 8. Deployment Guide

1. **Database (Neon)** — create a project, copy the pooled connection string into `DATABASE_URL`.
2. **Backend (Render)** — new Web Service from the `backend/` directory.
   - Build command: `npm install && npm run build && npm run prisma:generate`
   - Start command: `npm start`
   - Add the same env vars as `.env.example`, with `CLIENT_ORIGIN` set to your deployed frontend URL.
   - Run `npx prisma migrate deploy` once (Render's shell or a one-off job) to apply migrations.
3. **Frontend (Vercel)** — import the `frontend/` directory.
   - Framework preset: Vite
   - Env var: `VITE_API_URL` pointing at the Render backend's `/api` URL.

---

## 9. Screenshots
<img width="1897" height="907" alt="image" src="https://github.com/user-attachments/assets/62f0505e-466f-4411-9cf3-ed0a3f739fd4" />
<img width="1918" height="907" alt="image" src="https://github.com/user-attachments/assets/266ab58b-e60e-4647-83cd-79a0f13fbc04" />
<img width="1896" height="902" alt="image" src="https://github.com/user-attachments/assets/b2640c9c-15a7-4287-8c95-375e325ce954" />




---

## 10. Future Improvements

- Rich text editing (block-based) instead of a plain textarea
- Real-time collaborative editing (WebSockets / CRDT)
- Workspace-level sharing and roles (viewer/editor)
- Full-text search via Postgres `tsvector` for larger datasets
- Refresh tokens + token rotation instead of a single long-lived JWT
- Automated tests (Jest/Vitest + Supertest) alongside the Postman collection
- Drag-and-drop page reordering and breadcrumb navigation for deep nesting

---

## License

MIT — built as a portfolio project.
