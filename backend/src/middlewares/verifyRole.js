const ApiResponse = require('../utils/apiResponse');

/**
 * Role-based Access Control Middleware
 * @param  {...string} allowedRoles - Roles allowed to access the route
 */
const verifyRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return ApiResponse.unauthorized(res, 'Authentication required');
        }

        if (!allowedRoles.includes(req.user.role)) {
            return ApiResponse.forbidden(res, `Access denied. Required roles: ${allowedRoles.join(', ')}`);
        }

        next();
    };
};

module.exports = verifyRole;
