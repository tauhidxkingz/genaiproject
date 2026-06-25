// Import JWT library to verify tokens
const jwt = require('jsonwebtoken');

// Middleware to check if user is authenticated
const auth = (req, res, next) => {
    try {
        // Get token from Authorization header
        // Format: "Bearer <token>"
        const authHeader = req.header('Authorization');
        const token = authHeader ? authHeader.replace('Bearer ', '') : null;
        
        // Check if token exists
        if (!token) {
            console.log('No token provided');
            return res.status(401).json({ message: 'No token, authorization denied' });
        }

        // Verify the token using our secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Add user ID to request object for use in other functions
        req.userId = decoded.userId;
        
        console.log('Token verified for user:', decoded.userId);
        
        // Continue to the next middleware or route handler
        next();
    } catch (error) {
        console.log('Token verification failed:', error.message);
        res.status(401).json({ message: 'Token is not valid' });
    }
};

// Export the middleware function
module.exports = auth;
