const express = require('express');
const router = express.Router();
const { getSystemStats } = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');

// Path: /api/dashboard/stats
router.get('/stats', protect, getSystemStats);

module.exports = router;