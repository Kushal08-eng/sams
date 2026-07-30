const express = require('express');
const { attendanceReport, leaveReport } = require('../controllers/reportController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();
router.get('/attendance', authenticate, attendanceReport);
router.get('/leave', authenticate, leaveReport);

module.exports = router;
