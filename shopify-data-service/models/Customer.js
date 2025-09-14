const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Tenant = require('./Tenant');

const Customer = sequelize.define('Customer', {
    shopifyId: DataTypes.STRING,
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    tenantId: DataTypes.INTEGER
});

Customer.belongsTo(Tenant, { foreignKey: 'tenantId' });

module.exports = Customer;
