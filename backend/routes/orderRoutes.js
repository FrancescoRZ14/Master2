const express = require('express');
const router = express.Router();
const { getOrders, createOrder } = require('../controllers/orderController.js');
const { protect } = require('../middleware/authMiddleware.js');

router.route('/').get(protect, getOrders).post(protect, createOrder);

module.exports = router;
