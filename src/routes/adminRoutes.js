const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const { authorizeRole } = require('../middleware/roleMiddleware');
const { getAllTasks } = require('../controllers/adminController');

// Admin-only routes
router.get('/tasks', authenticateToken, authorizeRole(['admin']), getAllTasks);

module.exports = router;
