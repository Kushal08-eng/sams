const { query } = require('../config/db');
const { hashPassword } = require('../utils/password');
const { isValidEmail, isValidPassword, isNonEmptyString } = require('../utils/validate');
const { logAudit } = require('../utils/audit');

// GET /api/users?role=STUDENT|TEACHER  (admin only)
async function listUsers(req, res, next) {
  try {
    const { role } = req.query;
    const params = [];
    let where = "role IN ('STUDENT','TEACHER')";
    if (role === 'STUDENT' || role === 'TEACHER') {
      where = 'role = $1';
      params.push(role);
    }
    const result = await query(
      `SELECT id, email, first_name, last_name, role, created_at
       FROM users WHERE ${where}
       ORDER BY role ASC, last_name ASC, first_name ASC`,
      params
    );
    res.json({ users: result.rows.map(toPublicUser) });
  } catch (err) {
    next(err);
  }
}

// POST /api/users (admin only) — the ONLY place TEACHER/ADMIN accounts get created.
async function createUser(req, res, next) {
  try {
    const { email, password, firstName, lastName, role } = req.body;
    if (!isValidEmail(email)) return res.status(400).json({ error: 'Invalid email' });
    if (!isValidPassword(password)) {
      return res.status(400).json({ error: 'Password must be 8+ chars with an uppercase letter and a number' });
    }
    if (!isNonEmptyString(firstName) || !isNonEmptyString(lastName)) {
      return res.status(400).json({ error: 'First and last name are required' });
    }
    if (!['STUDENT', 'TEACHER', 'ADMIN'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const existing = await query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) return res.status(409).json({ error: 'Email already in use' });

    const hashed = await hashPassword(password);
    const result = await query(
      `INSERT INTO users (email, password, first_name, last_name, role)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING id, email, first_name, last_name, role, created_at`,
      [email, hashed, firstName, lastName, role]
    );
    const user = result.rows[0];
    await logAudit({ userId: req.user.userId, action: 'USER_CREATED', entity: 'User', entityId: user.id, details: { role } });
    res.status(201).json({ user: toPublicUser(user) });
  } catch (err) {
    next(err);
  }
}

// PATCH /api/users/:id (admin only)
async function updateUser(req, res, next) {
  try {
    const { id } = req.params;
    const { firstName, lastName, role } = req.body;
    const fields = [];
    const values = [];
    let i = 1;

    if (firstName !== undefined) { fields.push(`first_name = $${i++}`); values.push(firstName); }
    if (lastName !== undefined) { fields.push(`last_name = $${i++}`); values.push(lastName); }
    if (role !== undefined) {
      if (!['STUDENT', 'TEACHER', 'ADMIN'].includes(role)) {
        return res.status(400).json({ error: 'Invalid role' });
      }
      fields.push(`role = $${i++}`);
      values.push(role);
    }
    if (fields.length === 0) return res.status(400).json({ error: 'No fields to update' });

    fields.push(`updated_at = now()`);
    values.push(id);

    const result = await query(
      `UPDATE users SET ${fields.join(', ')} WHERE id = $${i} RETURNING id, email, first_name, last_name, role, created_at`,
      values
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found' });

    if (role !== undefined) {
      await logAudit({ userId: req.user.userId, action: 'ROLE_CHANGED', entity: 'User', entityId: id, details: { newRole: role } });
    }
    res.json({ user: toPublicUser(result.rows[0]) });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/users/:id (admin only)
async function deleteUser(req, res, next) {
  try {
    const { id } = req.params;
    const result = await query('DELETE FROM users WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found' });
    await logAudit({ userId: req.user.userId, action: 'USER_DELETED', entity: 'User', entityId: id });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

function toPublicUser(row) {
  return {
    id: row.id,
    email: row.email,
    firstName: row.first_name,
    lastName: row.last_name,
    role: row.role,
    createdAt: row.created_at,
  };
}

module.exports = { listUsers, createUser, updateUser, deleteUser };
