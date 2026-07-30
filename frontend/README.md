# SAMS Frontend (React + Vite)

React 18 SPA using `react-router-dom` for routing, Bootstrap for form/UI
components, Tailwind for layout utilities, and Socket.io client for
real-time attendance/leave events. Talks to the Express backend entirely
over `fetch` with `credentials: 'include'` — no token is ever stored in
localStorage or decoded on the client; identity comes from
`GET /api/auth/me`, which the server verifies against the httpOnly cookie.

## Setup

```bash
cp .env.example .env
npm install
npm run dev   # http://localhost:5173, expects the backend on :5000
```
