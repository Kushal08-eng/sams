# SAMS - Student Attendance Management System

SAMS is a web application for tracking student attendance, managing leave
requests, and generating attendance reports. It supports three user roles -
Admin, Teacher, and Student - each with a different set of permissions.

## Features

- Email/password authentication with JWT stored in an httpOnly cookie
- Role-based access control (Admin, Teacher, Student)
- Admin management of departments, classes, subjects, and users
- Class rosters (which students are enrolled in which class)
- Teachers mark attendance (Present, Absent, Late, On Leave) per class/subject/date
- Students and teachers view attendance history
- Leave requests: students submit, teachers/admins approve or reject
- Attendance and leave reports with percentage summaries, exportable as CSV
- Real-time updates over Socket.io when attendance or leave status changes
- Login rate limiting and a persisted audit log of key actions

## Tech Stack

**Frontend**: React 18, Vite, React Router, Bootstrap, Tailwind CSS, Socket.io client

**Backend**: Node.js, Express.js, Socket.io

**Database**: PostgreSQL, accessed with plain parameterized SQL via the `pg` driver (no ORM)

**Auth**: JSON Web Tokens (JWT) in httpOnly cookies, passwords hashed with bcrypt

## Project Structure

```
backend/            Express REST API
  src/
    config/          Database pool and Socket.io setup
    middleware/       Authentication, role checks, rate limiting, error handling
    utils/             Password hashing, JWT signing/verification, CSV export, audit logging
    db/                 schema.sql (table definitions) and seed.js (test data)
    controllers/         Request handlers, one file per resource
    routes/               Express routers, mounted under /api
    server.js             Entry point

frontend/            React single-page app
  src/
    components/       Reusable UI pieces (forms, layout, tables)
    context/           AuthContext - the logged-in user, read from the server
    pages/              One component per route
    services/            api.js (fetch wrapper) and socket.js (Socket.io client)
```

## Prerequisites

- Node.js 18 or later
- PostgreSQL 14 or later, running locally or reachable over the network

## Setup

### 1. Database

Create a database and a role for the app to use, for example:

```sql
CREATE USER sams_user WITH PASSWORD 'your_password';
CREATE DATABASE sams OWNER sams_user;
```

### 2. Backend

```bash
cd backend
cp .env.example .env
```

Edit `.env` and set `DATABASE_URL` and `JWT_SECRET`:

```
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://sams_user:your_password@localhost:5432/sams
PGSSL=false
JWT_SECRET=a-random-secret-at-least-32-characters-long
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
```

Then install dependencies and set up the database:

```bash
npm install
npm run db:schema   # creates tables
npm run db:seed     # creates test accounts
npm run dev          # starts the API on http://localhost:5000
```

### 3. Frontend

In a separate terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev   # starts on http://localhost:5173
```

The frontend's `.env` points at the backend:

```
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Once both are running, open http://localhost:5173 in a browser.

## Test Accounts

Created by `npm run db:seed`:

| Role    | Email             | Password     |
|---------|-------------------|--------------|
| Admin   | admin@sams.io     | Password123! |
| Teacher | teacher1@sams.io  | Password123! |
| Student | student1@sams.io  | Password123! |
| Student | student2@sams.io  | Password123! |
| Student | student3@sams.io  | Password123! |

## API Overview

All routes are prefixed with `/api`.

**Auth**
- `POST /auth/register` - create a student account
- `POST /auth/login` - log in, sets the auth cookie
- `GET /auth/me` - get the current logged-in user
- `POST /auth/logout` - clear the auth cookie

**Users** (admin only)
- `GET /users` - list users
- `POST /users` - create a user (any role, including teacher/admin)
- `PATCH /users/:id` - update a user
- `DELETE /users/:id` - delete a user

**Academic structure**
- `GET /departments`, `GET /classes`, `GET /subjects` - available to any logged-in user
- `GET /classes/:classId/roster` - teacher/admin only
- `POST /departments`, `POST /classes`, `POST /subjects`, `DELETE /classes/:id` - admin only
- `POST /classes/:classId/roster` - admin only, enrolls a student in a class

**Attendance**
- `POST /attendance/mark` - teacher/admin only
- `GET /attendance` - list attendance records

**Leave**
- `GET /leave` - list leave requests
- `POST /leave` - submit a leave request
- `PATCH /leave/:id` - teacher/admin only, approve or reject
- `DELETE /leave/:id` - withdraw a leave request

**Reports**
- `GET /reports/attendance` - attendance summary, supports `?format=csv`
- `GET /reports/leave` - leave usage summary

**Admin stats**
- `GET /admin/stats` - dashboard counts for the admin home page

**Health**
- `GET /health` - returns `{ status: "ok" }`

## Database Schema

- `users` - id, email, password (hashed), first name, last name, role
- `departments` - id, name, code
- `classes` - id, department, name, section
- `subjects` - id, class, name, code
- `class_enrollments` - which users are enrolled in which class
- `attendance` - one row per student/class/subject/date, with a status
- `leave_requests` - id, user, date range, reason, status
- `audit_logs` - a record of key actions (who did what, when)

See `backend/src/db/schema.sql` for the full definitions.

## Available Scripts

**Backend** (`backend/`)
- `npm run dev` - start the API with auto-reload
- `npm start` - start the API for production
- `npm run db:schema` - apply the database schema
- `npm run db:seed` - insert test accounts and sample data

**Frontend** (`frontend/`)
- `npm run dev` - start the Vite dev server
- `npm run build` - build for production into `dist/`
- `npm run preview` - preview the production build locally
