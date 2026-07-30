# SAMS (Student Attendance Management System)

A full-stack attendance management system built with **Express.js, React, and
PostgreSQL** (plain SQL via the `pg` driver — no ORM).

Rebuilt from an earlier Next.js/Prisma version to align the whole codebase
with a single stack: JavaScript/TypeScript, React, Node.js/Express, REST
APIs, Socket.io, PostgreSQL/MongoDB, and JWT auth.

## Project Structure

```
backend/    Express.js REST API — raw SQL (pg), JWT + bcrypt auth, Socket.io
frontend/   React 18 SPA (Vite) — react-router-dom, Bootstrap + Tailwind
```

See `backend/README.md` and `frontend/README.md` for setup details on each.

## Quick Start

```bash
# 1. Backend
cd backend
cp .env.example .env      # set DATABASE_URL and JWT_SECRET
npm install
npm run db:schema         # creates tables from src/db/schema.sql
npm run db:seed           # admin/teacher/student test accounts
npm run dev                # http://localhost:5000

# 2. Frontend (separate terminal)
cd frontend
cp .env.example .env
npm install
npm run dev                # http://localhost:5173
```

## Test accounts (after seeding)

| Role    | Email               | Password      |
|---------|---------------------|---------------|
| Admin   | admin@sams.io       | Password123!  |
| Teacher | teacher1@sams.io    | Password123!  |
| Student | student1@sams.io    | Password123!  |

## Technology Stack

- **Frontend**: React 18, Vite, react-router-dom, Bootstrap, Tailwind CSS, Socket.io client
- **Backend**: Node.js, Express.js, REST APIs, Socket.io
- **Database**: PostgreSQL (raw SQL via the `pg` driver — no ORM)
- **Auth**: JWT (httpOnly cookies), bcryptjs
- **Languages**: JavaScript

## What changed from the previous (Next.js/Prisma) version

- Split into a real Express backend + separate React frontend — no more Next.js API routes/App Router.
- Prisma replaced with plain, parameterized SQL (`backend/src/db/schema.sql`, `backend/src/controllers/*`).
- Fixed a real privilege-escalation bug: public signup used to let the client set `role: "ADMIN"` directly. It's now hardcoded to `STUDENT`; only an authenticated admin can create TEACHER/ADMIN accounts.
- Added a `class_enrollments` roster table so attendance can be validated against real enrollment (the old schema had no roster at all).
- Added rate limiting on login, a persisted `audit_logs` table (previously log-only), RFC-4180-safe CSV export, and wired Socket.io to a real server (previously the client pointed at a socket server that didn't exist).
- Collapsed duplicate leave-request routes into one canonical REST resource.
