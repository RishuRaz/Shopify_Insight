const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
    const authHeader = req.body.headers?.Authorization; // string
    if (!authHeader) return res.status(401).json({ error: 'Token missing' });
    const token = authHeader.split(' ')[1]; // now works
    console.log("this is token", token);
    if (!token) {
        return res.status(401).json({ error: 'Access denied, token missing' });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.tenant = payload;
        console.log("req.tenant is " , req.tenant);
        next();
    } catch (error) {
        return res.status(403).json({ error: 'Invalid token' });
    }
}

module.exports = { authenticateToken };
