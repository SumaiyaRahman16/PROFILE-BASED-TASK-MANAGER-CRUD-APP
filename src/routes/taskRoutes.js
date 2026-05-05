const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const { createNewTask, getTasks, updateUserTask, deleteUserTask } = require('../controllers/taskController');

// Protected routes - all require authentication
router.post('/', authenticateToken, createNewTask);
router.get('/', authenticateToken, getTasks);
router.put('/:id', authenticateToken, updateUserTask);
router.delete('/:id', authenticateToken, deleteUserTask);

module.exports = router;
