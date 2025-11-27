const express = require('express');
const router = express.Router();
const { getStock, updateStock, createStockItem } = require('../controllers/stockController.js');
const { protect } = require('../middleware/authMiddleware.js');

router.route('/').get(protect, getStock).post(protect, createStockItem);
router.route('/:id').put(protect, updateStock);

module.exports = router;
