const express = require('express');
const router = express.Router();
const { getTasks, createTask, updateTaskStatus } = require('../controllers/taskController.js');
const { protect } = require('../middleware/authMiddleware.js');

router.route('/').get(protect, getTasks).post(protect, createTask);
router.route('/:id/status').put(protect, updateTaskStatus);

module.exports = router;
