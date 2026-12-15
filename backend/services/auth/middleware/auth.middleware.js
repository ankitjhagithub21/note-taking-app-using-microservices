const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    try {
        // Extract token from the cookie
        const authToken = req.cookies?.token;

        if (!authToken) {
            return res.status(401).json({
                success: false,
                message: "Authorization token is missing"
            });
        }
        
        // Verify token
        const decoded = jwt.verify(authToken, process.env.JWT_SECRET);
        
        // Attach decoded user ID to the request object
        req.userId = decoded.id;
        
        // Call the next middleware
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

module.exports = protect;