const express = require('express');
const { createLeave, listLeaves, updateLeaveStatus, deleteLeave } = require('../controllers/leaveController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();
router.use(authenticate);

// One canonical route per operation (the original Next.js app had this
// split across /leave, /leave/request, /leave/get, /leave/approve, and
// /leave/[id] all doing overlapping things - collapsed to REST verbs here).
router.get('/', listLeaves);
router.post('/', createLeave);
router.patch('/:id', authorize('TEACHER', 'ADMIN'), updateLeaveStatus);
router.delete('/:id', deleteLeave);

module.exports = router;
