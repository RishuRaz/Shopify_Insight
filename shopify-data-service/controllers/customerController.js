const axios = require('axios');
const Customer = require('../models/Customer');
const Order = require('../models/Order');
const Product = require('../models/Product');
const sequelize = require('../config/db');
const { fn, col } = require('sequelize');
require('dotenv').config();

const shopifyStoreUrl = process.env.shopifyStoreUrl;
const accessToken = process.env.shopifyAccessToken;

// 1️⃣ Fetch and save Shopify data
async function sycnShopifyData(req, res) {
    const tenantId = req.tenant.id;

    try {
        // Customers
        const customersResponse = await axios.get(
            `${shopifyStoreUrl}/admin/api/2025-01/customers.json?limit=250`,
            { headers: { 'X-Shopify-Access-Token': accessToken } }
        );
        const customers = customersResponse.data.customers.map(c => ({
            shopifyId: c.id,
            name: `${c.first_name || ''} ${c.last_name || ''}`.trim(),
            email: c.email,
            tenantId
        }));
        await Customer.bulkCreate(customers, { ignoreDuplicates: true });

        // Orders
        const ordersResponse = await axios.get(
            `${shopifyStoreUrl}/admin/api/2025-01/orders.json?limit=250`,
            { headers: { 'X-Shopify-Access-Token': accessToken } }
        );
        const orders = ordersResponse.data.orders.map(o => ({
            shopifyId: o.id,
            totalPrice: o.total_price,
            tenantId
        }));
        await Order.bulkCreate(orders, { ignoreDuplicates: true });

        // Products
        const productsResponse = await axios.get(
            `${shopifyStoreUrl}/admin/api/2025-01/products.json?limit=250`,
            { headers: { 'X-Shopify-Access-Token': accessToken } }
        );
        const products = productsResponse.data.products.map(p => ({
            shopifyId: p.id,
            title: p.title,
            status: p.status,
            tenantId
        }));
        await Product.bulkCreate(products, { ignoreDuplicates: true });

        res.json({ message: 'Shopify data synced successfully!' });
    } catch (error) {
        console.error("Error syncing Shopify data:", error.response?.data || error.message);
        res.status(500).json({ error: error.message });
    }
}

// 2️⃣ Get summary from DB
async function getDashboardSummary(req, res) {
    const tenantId = req.tenant.id;

    try {
        const totalCustomers = await Customer.count({ where: { tenantId } });
        const totalOrders = await Order.count({ where: { tenantId } });
        const totalProducts = await Product.count({ where: { tenantId } });

        console.log("totalCustomers " , totalCustomers);
        console.log("totalOrders ", totalOrders);
        console.log("totalProducts ", totalProducts);

        const totalRevenueResult = await Order.findAll({
            where: { tenantId },
            attributes: [
                [sequelize.fn('SUM', sequelize.col('totalPrice')), 'totalRevenue']
            ],
            raw: true
        });
        const totalRevenue = totalRevenueResult[0].totalRevenue || 0;

        res.json({
            data : {
                totalCustomers,
                totalOrders,
                totalProducts,
                totalRevenue: parseFloat(totalRevenue).toFixed(2)
            },
            message : "Data send successfully"
        });
    } catch (error) {
        console.error("Error fetching dashboard summary:", error.message);
        res.status(500).json({ error: error.message });
    }
}


async function getOrderList(req, res) {
    const tenantId = req.tenant.id;

    try {
        const orders = await Order.findAll({
            where: { tenantId },
            attributes: ['id', 'shopifyId', 'totalPrice', 'createdAt'],
            order: [['createdAt', 'DESC']] // latest first
        });

        res.status(200).json({
            success: true,
            data : orders
        });
    } catch (error) {
        console.error("Error fetching orders:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch orders",
            error: error.message
        });
    }
}


async function getTopCustomers(req, res) {
    const tenantId = req.tenant.id;

    try {
        // 1️⃣ Aggregate orders by shopifyId (per customer in this tenant)
        const topCustomers = await Order.findAll({
            where: { tenantId },
            attributes: [
                "shopifyId",
                [fn("SUM", col("totalPrice")), "totalExpenditure"]
            ],
            group: ["shopifyId"],
            order: [[fn("SUM", col("totalPrice")), "DESC"]],
            limit: 5,
            raw: true
        });

        // 2️⃣ Fetch customer names based on shopifyId
        const results = await Promise.all(
            topCustomers.map(async (cust) => {
                const customer = await Customer.findOne({
                    where: { shopifyId: cust.shopifyId, tenantId } // tenant filter for safety
                });

                return {
                    firstName: customer ? customer.firstName : "Rishu",
                    lastName: customer ? customer.lastName : "Raj",
                    totalExpenditure: parseFloat(cust.totalExpenditure).toFixed(2)
                };
            })
        );

        res.status(200).json({
            success: true,
            data: results
        });
    } catch (error) {
        console.error("Error fetching top customers:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch top customers",
            error: error.message
        });
    }
}


module.exports = { sycnShopifyData, getDashboardSummary, getOrderList, getTopCustomers };
