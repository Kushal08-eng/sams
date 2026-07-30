const { query } = require('../config/db');
const { ATTENDANCE_STATUSES } = require('../utils/validate');
const { emitToClass } = require('../config/socket');

function normalizeDate(dateStr) {
  const d = new Date(dateStr);
  d.setUTCHours(0, 0, 0, 0);
  return d.toISOString().slice(0, 10); // YYYY-MM-DD for a DATE column
}

// POST /api/attendance/mark  (TEACHER, ADMIN)
// body: { records: [{ userId, classId, subjectId, status, date }, ...] }
// Bulk upsert via INSERT ... ON CONFLICT DO UPDATE, keyed on the same
// composite unique constraint (user_id, class_id, subject_id, date) the
// original Prisma schema used - re-marking a day updates instead of erroring.
async function markAttendance(req, res, next) {
  try {
    const { records } = req.body;
    if (!Array.isArray(records) || records.length === 0) {
      return res.status(400).json({ error: 'records must be a non-empty array' });
    }

    for (const r of records) {
      if (!r.userId || !r.classId || !r.subjectId || !r.date || !ATTENDANCE_STATUSES.includes(r.status)) {
        return res.status(400).json({ error: 'Each record needs userId, classId, subjectId, date, and a valid status' });
      }
    }

    const classIds = [...new Set(records.map((r) => r.classId))];
    const userIds = [...new Set(records.map((r) => r.userId))];

    // Validate every student is actually enrolled in the class being marked -
    // the original app had no roster table, so this check wasn't possible.
    const rosterCheck = await query(
      `SELECT user_id, class_id FROM class_enrollments
       WHERE class_id = ANY($1::uuid[]) AND user_id = ANY($2::uuid[])`,
      [classIds, userIds]
    );
    const enrolledSet = new Set(rosterCheck.rows.map((r) => `${r.user_id}:${r.class_id}`));
    const notEnrolled = records.filter((r) => !enrolledSet.has(`${r.userId}:${r.classId}`));
    if (notEnrolled.length > 0) {
      return res.status(400).json({
        error: 'One or more students are not enrolled in the class being marked',
        details: notEnrolled.map((r) => ({ userId: r.userId, classId: r.classId })),
      });
    }

    const client = await require('../config/db').pool.connect();
    let count = 0;
    try {
      await client.query('BEGIN');
      for (const r of records) {
        await client.query(
          `INSERT INTO attendance (user_id, class_id, subject_id, date, status)
           VALUES ($1,$2,$3,$4,$5)
           ON CONFLICT (user_id, class_id, subject_id, date)
           DO UPDATE SET status = EXCLUDED.status, updated_at = now()`,
          [r.userId, r.classId, r.subjectId, normalizeDate(r.date), r.status]
        );
        count += 1;
      }
      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }

    for (const classId of classIds) {
      emitToClass(classId, 'attendanceMarked', { classId, recordCount: count, timestamp: new Date().toISOString() });
    }

    res.json({ count });
  } catch (err) {
    next(err);
  }
}

// GET /api/attendance?classId=&subjectId=&startDate=&endDate=&userId=
// Students are always scoped to their own records regardless of query params.
async function getAttendance(req, res, next) {
  try {
    const { classId, subjectId, startDate, endDate } = req.query;
    const conditions = [];
    const params = [];
    let i = 1;

    if (classId) { conditions.push(`a.class_id = $${i++}`); params.push(classId); }
    if (subjectId) { conditions.push(`a.subject_id = $${i++}`); params.push(subjectId); }
    if (startDate) { conditions.push(`a.date >= $${i++}`); params.push(startDate); }
    if (endDate) { conditions.push(`a.date <= $${i++}`); params.push(endDate); }

    if (req.user.role === 'STUDENT') {
      conditions.push(`a.user_id = $${i++}`);
      params.push(req.user.userId);
    } else if (req.query.userId) {
      conditions.push(`a.user_id = $${i++}`);
      params.push(req.query.userId);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const result = await query(
      `SELECT a.*, u.first_name, u.last_name, u.email, s.name AS subject_name, s.code AS subject_code
       FROM attendance a
       JOIN users u ON u.id = a.user_id
       JOIN subjects s ON s.id = a.subject_id
       ${where}
       ORDER BY a.date ASC`,
      params
    );
    res.json({ records: result.rows });
  } catch (err) {
    next(err);
  }
}

module.exports = { markAttendance, getAttendance };
