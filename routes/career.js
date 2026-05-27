const express = require('express');
const router = express.Router();
const { addCareer, getAllCareers } = require('../controllers/careerController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Route 1: Get all careers (Koi bhi dekh sakta hai)
// GET "/api/careers"
router.get('/', getAllCareers);

// Route 2: Add a new career (Sirf Logged-in Admin kar sakta hai)
// POST "/api/careers"
router.post('/', protect, adminOnly, addCareer);

module.exports = router;