const express = require('express');
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const academicRoutes = require('./academicRoutes');
const attendanceRoutes = require('./attendanceRoutes');
const leaveRoutes = require('./leaveRoutes');
const reportRoutes = require('./reportRoutes');
const statsRoutes = require('./statsRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/', academicRoutes); // /departments, /classes, /subjects
router.use('/attendance', attendanceRoutes);
router.use('/leave', leaveRoutes);
router.use('/reports', reportRoutes);
router.use('/admin/stats', statsRoutes);

router.get('/health', (req, res) => res.json({ status: 'ok' }));

module.exports = router;
