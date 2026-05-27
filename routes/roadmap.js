const express = require('express');
const router = express.Router();
const { generateRoadmap, getHistory, askDoubt } = require('../controllers/roadmapController');
const { protect } = require('../middleware/authMiddleware');

// POST "/api/roadmaps/generate" -> Naya roadmap generate aur DB mein save karne ke liye
router.post('/generate', protect, generateRoadmap);

// GET "/api/roadmaps/my-roadmaps" -> User ki past search history nikalne ke liye
router.get('/my-roadmaps', protect, getHistory);

// POST "/api/roadmaps/ask-doubt" -> Live chat terminal par questions solve karne ke liye
router.post('/ask-doubt', protect, askDoubt);

module.exports = router;