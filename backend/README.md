# SAMS Backend (Express + PostgreSQL)

Plain Express.js REST API using raw SQL (via the `pg` driver — no ORM), JWT
authentication with `httpOnly` cookies, `bcrypt` password hashing, and
Socket.io for real-time attendance/leave events.

## Setup

```bash
cp .env.example .env    # fill in DATABASE_URL and JWT_SECRET
npm install
npm run db:schema       # creates tables from src/db/schema.sql
npm run db:seed         # admin/teacher/student test accounts
npm run dev             # starts on http://localhost:5000
```

## Structure

```
src/
  config/db.js        pg Pool
  config/socket.js    Socket.io wiring
  middleware/         auth (JWT verify + RBAC), rate limiting, error handling
  utils/              password hashing, JWT sign/verify, manual validation, CSV export, audit log
  db/schema.sql        table definitions (raw SQL, no migrations framework)
  db/seed.js            seed script
  controllers/          one file per resource
  routes/                Express routers, mounted under /api in routes/index.js
  server.js               entry point
```

## Test accounts (after seeding)
| Role    | Email               | Password      |
|---------|---------------------|---------------|
| Admin   | admin@sams.io       | Password123!  |
| Teacher | teacher1@sams.io    | Password123!  |
| Student | student1@sams.io    | Password123!  |
