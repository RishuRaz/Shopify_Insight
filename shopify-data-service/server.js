const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({extended:false}));

const sequelize = require('./config/db');

const customerRoutes = require('./routes/customerRoutes');
const tenantRoutes = require('./routes/tenantRoutes');
const orderRoutes = require('./routes/orderRoutes');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');


app.use('/api/orders', orderRoutes);
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/tenants', tenantRoutes);
app.use('/api/auth', authRoutes);


const PORT = process.env.PORT || 3000;


sequelize.authenticate()
    .then(() => {
        console.log('Database connected successfully!');
        return sequelize.sync({ force: true });
    })
    .then(() => {
        console.log('Database synced');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('Database error:', err);
    });

