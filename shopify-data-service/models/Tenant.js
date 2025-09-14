const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Tenant = sequelize.define('Tenant', {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING
});

module.exports = Tenant;
