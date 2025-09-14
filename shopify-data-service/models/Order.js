const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Tenant = require('./Tenant');

const Order = sequelize.define('Order', {
    shopifyId: DataTypes.STRING,
    totalPrice: DataTypes.FLOAT,
    createdAt: DataTypes.DATE,
    tenantId: DataTypes.INTEGER
});

Order.belongsTo(Tenant, { foreignKey: 'tenantId' });

module.exports = Order;
