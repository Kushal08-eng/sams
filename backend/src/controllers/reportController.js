const { query } = require('../config/db');
const { toCsv } = require('../utils/csv');

// GET /api/reports/attendance?classId=&subjectId=&startDate=&endDate=&format=csv
// Aggregation happens in SQL (GROUP BY) rather than pulling every row into
// Node and grouping in memory - the original Next.js version did the latter
// with a JS Map, which doesn't scale once attendance hits real volume.
async function attendanceReport(req, res, next) {
  try {
    const { classId, subjectId, startDate, endDate, format } = req.query;
    if (!classId) return res.status(400).json({ error: 'classId is required' });

    const conditions = ['a.class_id = $1'];
    const params = [classId];
    let i = 2;
    if (subjectId) { conditions.push(`a.subject_id = $${i++}`); params.push(subjectId); }
    if (startDate) { conditions.push(`a.date >= $${i++}`); params.push(startDate); }
    if (endDate) { conditions.push(`a.date <= $${i++}`); params.push(endDate); }
    if (req.user.role === 'STUDENT') { conditions.push(`a.user_id = $${i++}`); params.push(req.user.userId); }

    const where = conditions.join(' AND ');

    const result = await query(
      `SELECT
         u.id AS student_id, u.first_name, u.last_name, u.email,
         COUNT(*) AS total,
         COUNT(*) FILTER (WHERE a.status = 'PRESENT') AS present,
         COUNT(*) FILTER (WHERE a.status = 'ABSENT') AS absent,
         COUNT(*) FILTER (WHERE a.status = 'LATE') AS late
       FROM attendance a
       JOIN users u ON u.id = a.user_id
       WHERE ${where}
       GROUP BY u.id, u.first_name, u.last_name, u.email
       ORDER BY u.last_name ASC, u.first_name ASC`,
      params
    );

    const summary = result.rows.map((r) => {
      const total = Number(r.total);
      const present = Number(r.present);
      const absent = Number(r.absent);
      const late = Number(r.late);
      return {
        student: { id: r.student_id, firstName: r.first_name, lastName: r.last_name, email: r.email },
        total, present, absent, late,
        presentPct: total > 0 ? +((present / total) * 100).toFixed(1) : 0,
        absentPct: total > 0 ? +((absent / total) * 100).toFixed(1) : 0,
        latePct: total > 0 ? +((late / total) * 100).toFixed(1) : 0,
      };
    });

    if (format === 'csv') {
      const headers = ['Student', 'Email', 'Total', 'Present', 'Absent', 'Late', 'Present %'];
      const rows = summary.map((s) => [
        `${s.student.firstName} ${s.student.lastName}`,
        s.student.email,
        s.total, s.present, s.absent, s.late, s.presentPct,
      ]);
      const csv = toCsv(headers, rows);
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="attendance-report.csv"');
      return res.send(csv);
    }

    res.json({ summary });
  } catch (err) {
    next(err);
  }
}

// GET /api/reports/leave — leave usage per user within an optional date range
async function leaveReport(req, res, next) {
  try {
    const { startDate, endDate } = req.query;
    const conditions = [];
    const params = [];
    let i = 1;
    if (startDate) { conditions.push(`l.start_date >= $${i++}`); params.push(startDate); }
    if (endDate) { conditions.push(`l.end_date <= $${i++}`); params.push(endDate); }
    if (req.user.role === 'STUDENT') { conditions.push(`l.user_id = $${i++}`); params.push(req.user.userId); }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const result = await query(
      `SELECT u.id AS user_id, u.first_name, u.last_name,
              COUNT(*) AS total_requests,
              COUNT(*) FILTER (WHERE l.status = 'APPROVED') AS approved,
              COUNT(*) FILTER (WHERE l.status = 'REJECTED') AS rejected,
              COUNT(*) FILTER (WHERE l.status = 'PENDING') AS pending
       FROM leave_requests l JOIN users u ON u.id = l.user_id
       ${where}
       GROUP BY u.id, u.first_name, u.last_name
       ORDER BY u.last_name ASC`,
      params
    );
    res.json({ summary: result.rows });
  } catch (err) {
    next(err);
  }
}

module.exports = { attendanceReport, leaveReport };
