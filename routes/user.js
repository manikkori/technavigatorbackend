const express = require('express');
const router = express.Router();
const { getAllUsers, deleteUser } = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// GET "/api/users" -> Saare users list karna
router.get('/', protect, adminOnly, getAllUsers);

// DELETE "/api/users/:id" -> Kisi user ko delete karna
router.delete('/:id', protect, adminOnly, deleteUser);

module.exports = router;