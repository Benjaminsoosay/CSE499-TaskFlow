const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    // Get token from header
    const token = req.header('Authorization');

    // Check if no token
    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    // Verify token
    try {
        const tokenString = token.split(' ')[1]; 
        const decoded = jwt.verify(tokenString, process.env.JWT_SECRET);
        
        // Safely attach the user: handles both { id: ... } and { user: { id: ... } }
        req.user = decoded.user || decoded; 
        next();
    } catch (err) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};