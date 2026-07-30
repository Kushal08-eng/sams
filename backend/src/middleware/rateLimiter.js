// Minimal in-memory fixed-window rate limiter for the login endpoint.
// The original Next.js app had none at all - repeated login attempts were
// unmitigated beyond bcrypt's cost factor. This isn't distributed-safe
// (per-process memory), but it closes the gap for a single-instance deploy;
// swap for a Redis-backed limiter if this ever runs on multiple instances.

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS = 10;

const attempts = new Map(); // key -> { count, windowStart }

function loginRateLimiter(req, res, next) {
  const key = `${req.ip}:${(req.body?.email || '').toLowerCase()}`;
  const now = Date.now();
  const entry = attempts.get(key);

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    attempts.set(key, { count: 1, windowStart: now });
    return next();
  }

  if (entry.count >= MAX_ATTEMPTS) {
    const retryAfterSec = Math.ceil((WINDOW_MS - (now - entry.windowStart)) / 1000);
    res.set('Retry-After', String(retryAfterSec));
    return res.status(429).json({ error: 'Too many login attempts. Try again later.' });
  }

  entry.count += 1;
  next();
}

module.exports = { loginRateLimiter };
