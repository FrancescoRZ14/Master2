const express = require('express');
const router = express.Router();
const { getQuotes, createQuote, convertToOrder, generatePDF } = require('../controllers/quoteController.js');
const { protect } = require('../middleware/authMiddleware.js');

router.route('/').get(protect, getQuotes).post(protect, createQuote);
router.route('/:id/convert').post(protect, convertToOrder);
router.route('/:id/pdf').get(protect, generatePDF);

module.exports = router;
