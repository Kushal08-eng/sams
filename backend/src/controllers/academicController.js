// Departments, Classes, Subjects, and class roster (enrollments) -
// grouped in one controller since each is a small CRUD resource that
// only admins manage.
const { query } = require('../config/db');
const { isNonEmptyString } = require('../utils/validate');

// ---- Departments ----
async function listDepartments(req, res, next) {
  try {
    const result = await query('SELECT * FROM departments ORDER BY name ASC');
    res.json({ departments: result.rows });
  } catch (err) { next(err); }
}

async function createDepartment(req, res, next) {
  try {
    const { name, code } = req.body;
    if (!isNonEmptyString(name) || !isNonEmptyString(code)) {
      return res.status(400).json({ error: 'Name and code are required' });
    }
    const result = await query(
      'INSERT INTO departments (name, code) VALUES ($1,$2) RETURNING *',
      [name, code]
    );
    res.status(201).json({ department: result.rows[0] });
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'Department name/code already exists' });
    next(err);
  }
}

// ---- Classes ----
async function listClasses(req, res, next) {
  try {
    const result = await query(
      `SELECT c.*, d.name AS department_name
       FROM classes c JOIN departments d ON d.id = c.department_id
       ORDER BY d.name ASC, c.name ASC, c.section ASC`
    );
    res.json({ classes: result.rows });
  } catch (err) { next(err); }
}

async function createClass(req, res, next) {
  try {
    const { departmentId, name, section } = req.body;
    if (!departmentId || !isNonEmptyString(name) || !isNonEmptyString(section)) {
      return res.status(400).json({ error: 'departmentId, name and section are required' });
    }
    const result = await query(
      'INSERT INTO classes (department_id, name, section) VALUES ($1,$2,$3) RETURNING *',
      [departmentId, name, section]
    );
    res.status(201).json({ class: result.rows[0] });
  } catch (err) { next(err); }
}

async function deleteClass(req, res, next) {
  try {
    const result = await query('DELETE FROM classes WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Class not found' });
    res.json({ success: true });
  } catch (err) { next(err); }
}

// ---- Subjects ----
async function listSubjects(req, res, next) {
  try {
    const { classId } = req.query;
    const params = [];
    let where = '';
    if (classId) { where = 'WHERE class_id = $1'; params.push(classId); }
    const result = await query(`SELECT * FROM subjects ${where} ORDER BY name ASC`, params);
    res.json({ subjects: result.rows });
  } catch (err) { next(err); }
}

async function createSubject(req, res, next) {
  try {
    const { classId, name, code } = req.body;
    if (!classId || !isNonEmptyString(name) || !isNonEmptyString(code)) {
      return res.status(400).json({ error: 'classId, name and code are required' });
    }
    const result = await query(
      'INSERT INTO subjects (class_id, name, code) VALUES ($1,$2,$3) RETURNING *',
      [classId, name, code]
    );
    res.status(201).json({ subject: result.rows[0] });
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'Subject code already exists' });
    next(err);
  }
}

// ---- Roster (class_enrollments) ----
// Fixes the gap from the original schema: attendance can now be checked
// against an actual student roster instead of trusting any userId/classId pair.
async function listRoster(req, res, next) {
  try {
    const { classId } = req.params;
    const result = await query(
      `SELECT u.id, u.first_name, u.last_name, u.email
       FROM class_enrollments e JOIN users u ON u.id = e.user_id
       WHERE e.class_id = $1
       ORDER BY u.last_name ASC, u.first_name ASC`,
      [classId]
    );
    res.json({ students: result.rows });
  } catch (err) { next(err); }
}

async function enrollStudent(req, res, next) {
  try {
    const { classId } = req.params;
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ error: 'userId is required' });

    const student = await query("SELECT id, role FROM users WHERE id = $1", [userId]);
    if (student.rows.length === 0 || student.rows[0].role !== 'STUDENT') {
      return res.status(400).json({ error: 'userId must belong to an existing STUDENT' });
    }

    await query(
      `INSERT INTO class_enrollments (user_id, class_id) VALUES ($1,$2)
       ON CONFLICT (user_id, class_id) DO NOTHING`,
      [userId, classId]
    );
    res.status(201).json({ success: true });
  } catch (err) { next(err); }
}

module.exports = {
  listDepartments, createDepartment,
  listClasses, createClass, deleteClass,
  listSubjects, createSubject,
  listRoster, enrollStudent,
};
