const express = require('express');
const router = express.Router();
const multer = require('multer');
const { analyzeResume } = require('../controllers/resumeController');
const { protect } = require('../middleware/authMiddleware');

// Multer Setup (File ko memory mein store karne ke liye)
const storage = multer.memoryStorage();
const upload = multer({ storage: storage, limits: { fileSize: 5 * 1024 * 1024 } }); // Max 5MB

// Route: Upload & Analyze Resume (POST "/api/resume/analyze")
// 'upload.single("resume")' ka matlab hai frontend se 'resume' naam se ek file aayegi
router.post('/analyze', protect, upload.single('resume'), analyzeResume);

module.exports = router;