const ApiResponse = require('../utils/apiResponse');

/**
 * Global Error Handler Middleware
 */
const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map(e => e.message);
        return ApiResponse.validationError(res, errors, 'Validation failed');
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        return ApiResponse.error(res, `${field} already exists`, 400);
    }

    // Mongoose cast error (invalid ObjectId)
    if (err.name === 'CastError') {
        return ApiResponse.error(res, 'Invalid ID format', 400);
    }

    // JWT errors
    if (err.name === 'JsonWebTokenError') {
        return ApiResponse.unauthorized(res, 'Invalid token');
    }

    if (err.name === 'TokenExpiredError') {
        return ApiResponse.unauthorized(res, 'Token expired');
    }

    // Default error
    return ApiResponse.serverError(
        res,
        process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    );
};

module.exports = { errorHandler };
