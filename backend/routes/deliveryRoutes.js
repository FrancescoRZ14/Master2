const express = require('express');
const router = express.Router();
const { getDeliveries, createDelivery } = require('../controllers/deliveryController.js');
const { protect } = require('../middleware/authMiddleware.js');

router.route('/').get(protect, getDeliveries).post(protect, createDelivery);

module.exports = router;
