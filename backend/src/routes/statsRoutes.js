const express = require('express');
const { adminStats } = require('../controllers/statsController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();
router.get('/', authenticate, authorize('ADMIN'), adminStats);

module.exports = router;
