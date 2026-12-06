const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    // Get token from header
    const token = req.header('Authorization');

    // Check if no token
    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    // Verify token (assuming token is sent as "Bearer <token>")
    try {
        const tokenString = token.split(' ')[1]; 
        const decoded = jwt.verify(tokenString, process.env.JWT_SECRET);
        
        // This relies on your token being signed with a nested 'user' object
        req.user = decoded.user; 
        next();
    } catch (err) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};