const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const Tenant = require('../models/Tenant');

router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;
    // console.log("here is hub", name, email, password);
    try {
        // 1. Check if tenant already exists
        const existingTenant = await Tenant.findOne({ where: { email: email.toLowerCase() } });
        if (existingTenant) {
            return res.status(400).json({ error: 'User already exists with this email' });
        }

        // 2. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 3. Create and save tenant
        const tenant = await Tenant.create({
            name,
            email: email.toLowerCase(),
            password: hashedPassword
        });

        res.json({ message: 'Tenant created!', tenantId: tenant.id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
