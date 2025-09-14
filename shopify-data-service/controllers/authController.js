const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Tenant = require('../models/Tenant');

async function login(req, res) {
    const { email, password } = req.body;
    console.log('shubham ' , email, password);
    try {
        const tenant = await Tenant.findOne({ where: { email } });
        if (!tenant) {
            console.log("tenant not found shubham singh");
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        console.log("Tenant found shubham singh");
        const isMatch = await bcrypt.compare(password, tenant.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const token = jwt.sign(
            { id: tenant.id, email: tenant.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ message: 'Login successful', token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = { login };
