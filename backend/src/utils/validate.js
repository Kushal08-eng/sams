// Plain, dependency-free request validation (no Zod/Joi) so every check here
// maps directly to core JavaScript.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(value) {
  return typeof value === 'string' && EMAIL_RE.test(value);
}

// At least 8 chars, one uppercase letter, one number.
function isValidPassword(value) {
  return (
    typeof value === 'string' &&
    value.length >= 8 &&
    /[A-Z]/.test(value) &&
    /[0-9]/.test(value)
  );
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidDateString(value) {
  if (typeof value !== 'string') return false;
  const d = new Date(value);
  return !Number.isNaN(d.getTime());
}

const ATTENDANCE_STATUSES = ['PRESENT', 'ABSENT', 'LATE', 'ON_LEAVE'];
const LEAVE_STATUSES = ['PENDING', 'APPROVED', 'REJECTED'];
const ROLES = ['STUDENT', 'TEACHER', 'ADMIN'];

module.exports = {
  isValidEmail,
  isValidPassword,
  isNonEmptyString,
  isValidDateString,
  ATTENDANCE_STATUSES,
  LEAVE_STATUSES,
  ROLES,
};
