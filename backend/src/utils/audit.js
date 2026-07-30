const { query } = require('../config/db');

// Persists audit events to a real table (audit_logs) so history is queryable
// from the app itself. The original Next.js version only wrote these to
// Winston log output with a comment noting the DB table didn't exist yet.
async function logAudit({ userId, action, entity, entityId, details }) {
  try {
    await query(
      `INSERT INTO audit_logs (user_id, action, entity, entity_id, details)
       VALUES ($1, $2, $3, $4, $5)`,
      [userId || null, action, entity, entityId || null, details ? JSON.stringify(details) : null]
    );
  } catch (err) {
    // Audit logging must never break the calling request.
    console.error('[audit] failed to write audit log', err);
  }
}

module.exports = { logAudit };
