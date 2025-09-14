const axios = require('axios');
const Order = require('../models/Order');

async function fetchOrders(req, res) {
    const { shopifyStoreUrl, accessToken, tenantId } = req.body;
    try {
        const response = await axios.get(`https://${shopifyStoreUrl}/admin/api/2025-01/orders.json`, {
            headers: {
                'X-Shopify-Access-Token': accessToken
            }
        });

        const orders = response.data.orders.map(order => ({
            shopifyId: order.id,
            total: parseFloat(order.total_price),
            createdAt: new Date(order.created_at),
            tenantId
        }));

        await Order.bulkCreate(orders, { ignoreDuplicates: true });

        res.json({ message: 'Orders saved!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = { fetchOrders };
