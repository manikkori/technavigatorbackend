const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// Route 1: Create a User (POST "/api/auth/register")
router.post('/register', register);

// Route 2: Login a User (POST "/api/auth/login")
router.post('/login', login);

module.exports = router;