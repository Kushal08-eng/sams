const { query } = require('../config/db');
const { hashPassword, verifyPassword } = require('../utils/password');
const { signToken } = require('../utils/jwt');
const { isValidEmail, isValidPassword, isNonEmptyString } = require('../utils/validate');
const { logAudit } = require('../utils/audit');

const COOKIE_OPTS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
};

// POST /api/auth/register
// NOTE: role is intentionally NOT accepted from the request body. The
// original Next.js version let the client pass role: 'ADMIN' straight
// through to signup with no server-side check - anyone could self-promote
// to admin. Every public signup here is hardcoded to STUDENT; TEACHER/ADMIN
// accounts can only be created via POST /api/users, which requires an
// authenticated ADMIN caller (see userController.js).
async function register(req, res, next) {
  try {
    const { firstName, lastName, email, password, confirmPassword } = req.body;

    if (!isNonEmptyString(firstName) || !isNonEmptyString(lastName)) {
      return res.status(400).json({ error: 'First and last name are required' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }
    if (!isValidPassword(password)) {
      return res.status(400).json({
        error: 'Password must be at least 8 characters and include one uppercase letter and one number',
      });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }

    const existing = await query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Email already in use' });
    }

    const hashed = await hashPassword(password);
    const result = await query(
      `INSERT INTO users (email, password, first_name, last_name, role)
       VALUES ($1, $2, $3, $4, 'STUDENT')
       RETURNING id, email, first_name, last_name, role, created_at`,
      [email, hashed, firstName, lastName]
    );
    const user = result.rows[0];

    await logAudit({ userId: user.id, action: 'USER_REGISTERED', entity: 'User', entityId: user.id });

    const token = signToken({ id: user.id, email: user.email, role: user.role });
    res.cookie('token', token, COOKIE_OPTS);
    return res.status(201).json({ success: true, user: toPublicUser(user) });
  } catch (err) {
    next(err);
  }
}

// POST /api/auth/login
async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!isValidEmail(email) || !isNonEmptyString(password)) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const result = await query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const match = await verifyPassword(password, user.password);
    if (!match) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = signToken(user);
    res.cookie('token', token, COOKIE_OPTS);
    return res.json({ success: true, user: toPublicUser(user) });
  } catch (err) {
    next(err);
  }
}

// GET /api/auth/me — lets the frontend confirm identity/role from the
// server-verified cookie instead of decoding a JWT copy on the client.
async function me(req, res, next) {
  try {
    const result = await query(
      'SELECT id, email, first_name, last_name, role FROM users WHERE id = $1',
      [req.user.userId]
    );
    const user = result.rows[0];
    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.json({ user: toPublicUser(user) });
  } catch (err) {
    next(err);
  }
}

// POST /api/auth/logout
function logout(req, res) {
  res.clearCookie('token', { path: '/' });
  res.json({ success: true });
}

function toPublicUser(row) {
  return {
    id: row.id,
    email: row.email,
    firstName: row.first_name,
    lastName: row.last_name,
    role: row.role,
  };
}

module.exports = { register, login, me, logout };
