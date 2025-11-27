const express = require('express');
const router = express.Router();
const { getClients, createClient } = require('../controllers/clientController.js');
const { protect } = require('../middleware/authMiddleware.js');

router.route('/').get(protect, getClients).post(protect, createClient);

module.exports = router;
