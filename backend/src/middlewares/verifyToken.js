const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiResponse = require('../utils/apiResponse');

/**
 * Verify JWT Token Middleware
 */
const verifyToken = async (req, res, next) => {
    try {
        // Get token from header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return ApiResponse.unauthorized(res, 'Access token is required');
        }

        const token = authHeader.split(' ')[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Get user from database
        const user = await User.findById(decoded.id);

        if (!user) {
            return ApiResponse.unauthorized(res, 'User not found');
        }

        if (!user.isActive) {
            return ApiResponse.unauthorized(res, 'Account is deactivated');
        }

        // Attach user to request
        req.user = {
            id: user._id,
            email: user.email,
            role: user.role,
            name: user.name
        };

        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return ApiResponse.unauthorized(res, 'Token expired');
        }
        if (error.name === 'JsonWebTokenError') {
            return ApiResponse.unauthorized(res, 'Invalid token');
        }
        return ApiResponse.serverError(res, 'Authentication failed');
    }
};

module.exports = verifyToken;
