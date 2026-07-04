const express = require('express');
const router = express.Router();
const { createTask, acceptTask, completeTask, failTask } = require('../controllers/taskController');
const { protect, authorize } = require('../middleware/auth');
const { createTaskValidation, validate } = require('../middleware/validation');

// Create task (admin only)
router.post('/', [protect, authorize('admin'), ...createTaskValidation, validate], createTask);

// Accept task (employee only)
router.put('/:taskId/accept', protect, authorize('employee'), acceptTask);

// Complete task (employee only)
router.put('/:taskId/complete', protect, authorize('employee'), completeTask);

// Fail task (employee only)
router.put('/:taskId/fail', protect, authorize('employee'), failTask);

module.exports = router;
