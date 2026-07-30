const { verifyToken } = require('../utils/jwt');

// Reads the JWT from the httpOnly cookie, verifies it, and attaches the
// payload to req.user. Every protected route uses this instead of each
// route re-implementing its own check (that duplication was a real gap
// in the original Next.js API routes).
function authenticate(req, res, next) {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
  req.user = payload;
  next();
}

// Usage: authorize('ADMIN') or authorize('ADMIN', 'TEACHER')
function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
}

module.exports = { authenticate, authorize };
