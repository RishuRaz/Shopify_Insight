const express = require('express');
const router = express.Router();
const { fetchProducts } = require('../controllers/productController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.post('/fetch-products', authenticateToken, fetchProducts);

module.exports = router;
