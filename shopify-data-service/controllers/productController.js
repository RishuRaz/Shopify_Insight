const axios = require('axios');
const Product = require('../models/Product');

async function fetchProducts(req, res) {
    const { shopifyStoreUrl, accessToken, tenantId } = req.body;
    try {
        const response = await axios.get(`https://${shopifyStoreUrl}/admin/api/2025-01/products.json`, {
            headers: {
                'X-Shopify-Access-Token': accessToken
            }
        });

        const products = response.data.products.map(product => ({
            shopifyId: product.id,
            title: product.title,
            price: parseFloat(product.variants[0]?.price || 0),
            tenantId
        }));

        await Product.bulkCreate(products, { ignoreDuplicates: true });

        res.json({ message: 'Products saved!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = { fetchProducts };
