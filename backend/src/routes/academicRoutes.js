const express = require('express');
const ctrl = require('../controllers/academicController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Anyone authenticated can read departments/classes/subjects (needed to
// populate dropdowns on the attendance-marking and reports screens).
router.get('/departments', authenticate, ctrl.listDepartments);
router.get('/classes', authenticate, ctrl.listClasses);
router.get('/subjects', authenticate, ctrl.listSubjects);
router.get('/classes/:classId/roster', authenticate, authorize('ADMIN', 'TEACHER'), ctrl.listRoster);

// Only admins can create/manage the academic structure.
router.post('/departments', authenticate, authorize('ADMIN'), ctrl.createDepartment);
router.post('/classes', authenticate, authorize('ADMIN'), ctrl.createClass);
router.delete('/classes/:id', authenticate, authorize('ADMIN'), ctrl.deleteClass);
router.post('/subjects', authenticate, authorize('ADMIN'), ctrl.createSubject);
router.post('/classes/:classId/roster', authenticate, authorize('ADMIN'), ctrl.enrollStudent);

module.exports = router;
