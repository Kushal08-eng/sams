const { query } = require('../config/db');
const { isNonEmptyString } = require('../utils/validate');
const { emitToUser } = require('../config/socket');

// POST /api/leave — create a leave request (any authenticated user)
async function createLeave(req, res, next) {
  try {
    const { startDate, endDate, reason } = req.body;
    if (!startDate || !endDate || !isNonEmptyString(reason) || reason.trim().length < 10) {
      return res.status(400).json({ error: 'startDate, endDate and a reason (10+ chars) are required' });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    if (end < start) return res.status(400).json({ error: 'End date must be after start date' });
    if (start < today) return res.status(400).json({ error: 'Cannot request leave for past dates' });

    const result = await query(
      `INSERT INTO leave_requests (user_id, start_date, end_date, reason, status)
       VALUES ($1,$2,$3,$4,'PENDING') RETURNING *`,
      [req.user.userId, startDate, endDate, reason]
    );
    res.status(201).json({ leaveRequest: result.rows[0] });
  } catch (err) {
    next(err);
  }
}

// GET /api/leave?status=PENDING — students see only their own; teacher/admin see all
async function listLeaves(req, res, next) {
  try {
    const { status } = req.query;
    const conditions = [];
    const params = [];
    let i = 1;

    if (req.user.role === 'STUDENT') {
      conditions.push(`l.user_id = $${i++}`);
      params.push(req.user.userId);
    }
    if (status) {
      conditions.push(`l.status = $${i++}`);
      params.push(status);
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const result = await query(
      `SELECT l.*, u.first_name, u.last_name, u.email
       FROM leave_requests l JOIN users u ON u.id = l.user_id
       ${where}
       ORDER BY l.created_at DESC`,
      params
    );
    res.json({ leaves: result.rows });
  } catch (err) {
    next(err);
  }
}

// PATCH /api/leave/:id — TEACHER/ADMIN approve or reject. Must be PENDING.
async function updateLeaveStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['APPROVED', 'REJECTED'].includes(status)) {
      return res.status(400).json({ error: 'status must be APPROVED or REJECTED' });
    }

    const existing = await query('SELECT * FROM leave_requests WHERE id = $1', [id]);
    if (existing.rows.length === 0) return res.status(404).json({ error: 'Leave request not found' });
    if (existing.rows[0].status !== 'PENDING') {
      return res.status(409).json({ error: 'Only PENDING requests can be updated' });
    }

    const result = await query(
      `UPDATE leave_requests SET status = $1, updated_at = now() WHERE id = $2 RETURNING *`,
      [status, id]
    );
    const updated = result.rows[0];

    emitToUser(updated.user_id, 'leaveApproved', {
      userId: updated.user_id,
      requestId: updated.id,
      approved: status === 'APPROVED',
    });

    res.json({ leaveRequest: updated });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/leave/:id — student cancels own PENDING request; admin can delete any.
async function deleteLeave(req, res, next) {
  try {
    const { id } = req.params;
    const existing = await query('SELECT * FROM leave_requests WHERE id = $1', [id]);
    if (existing.rows.length === 0) return res.status(404).json({ error: 'Leave request not found' });
    const leave = existing.rows[0];

    if (req.user.role === 'STUDENT') {
      if (leave.user_id !== req.user.userId) {
        return res.status(403).json({ error: "Cannot cancel another student's request" });
      }
      if (leave.status !== 'PENDING') {
        return res.status(409).json({ error: 'Can only cancel PENDING requests' });
      }
    } else if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    await query('DELETE FROM leave_requests WHERE id = $1', [id]);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

module.exports = { createLeave, listLeaves, updateLeaveStatus, deleteLeave };
