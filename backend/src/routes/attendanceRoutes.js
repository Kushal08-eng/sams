const express = require('express');
const { markAttendance, getAttendance } = require('../controllers/attendanceController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/mark', authenticate, authorize('TEACHER', 'ADMIN'), markAttendance);
router.get('/', authenticate, getAttendance);

module.exports = router;
