const { query } = require('../config/db');

// GET /api/admin/stats — ADMIN only, dashboard summary cards
async function adminStats(req, res, next) {
  try {
    const today = new Date().toISOString().slice(0, 10);

    const [students, teachers, classes, todayRows] = await Promise.all([
      query("SELECT COUNT(*)::int AS count FROM users WHERE role = 'STUDENT'"),
      query("SELECT COUNT(*)::int AS count FROM users WHERE role = 'TEACHER'"),
      query('SELECT COUNT(*)::int AS count FROM classes'),
      query('SELECT status FROM attendance WHERE date = $1', [today]),
    ]);

    const todayTotal = todayRows.rows.length;
    const todayPresent = todayRows.rows.filter((r) => r.status === 'PRESENT').length;
    const todayPct = todayTotal > 0 ? +((todayPresent / todayTotal) * 100).toFixed(1) : null;

    res.json({
      totalStudents: students.rows[0].count,
      totalTeachers: teachers.rows[0].count,
      totalClasses: classes.rows[0].count,
      todayTotal,
      todayPresent,
      todayPct,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { adminStats };
