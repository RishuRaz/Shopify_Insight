const express = require('express');
const router = express.Router();
const { fetchOrders } = require('../controllers/orderController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.post('/fetch-orders', authenticateToken, fetchOrders);

module.exports = router;
