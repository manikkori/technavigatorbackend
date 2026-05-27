const express = require('express');
const router = express.Router();
const { generateAssessment, evaluateResult } = require('../controllers/quizController');
const { protect } = require('../middleware/authMiddleware');

router.post('/generate', protect, generateAssessment);
router.post('/analyze', protect, evaluateResult); // Naya route

module.exports = router;