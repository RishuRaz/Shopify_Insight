const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Tenant = require('./Tenant');

const Product = sequelize.define('Product', {
    shopifyId: DataTypes.STRING,
    title: DataTypes.STRING,
    price: DataTypes.FLOAT,
    tenantId: DataTypes.INTEGER
});

Product.belongsTo(Tenant, { foreignKey: 'tenantId' });

module.exports = Product;
