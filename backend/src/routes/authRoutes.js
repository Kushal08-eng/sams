const express = require('express');
const { register, login, me, logout } = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const { loginRateLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/register', register);
router.post('/login', loginRateLimiter, login);
router.get('/me', authenticate, me);
router.post('/logout', logout);

module.exports = router;
