const express = require('express');
const router = express.Router();
const { sycnShopifyData, getDashboardSummary, getOrderList, getTopCustomers } = require('../controllers/customerController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.post('/sync-customers', authenticateToken, sycnShopifyData);
router.post('/fetch-customers', authenticateToken, getDashboardSummary)
router.post('/orderlist', authenticateToken, getOrderList)
router.post('/top-customers', authenticateToken, getTopCustomers)

module.exports = router;

