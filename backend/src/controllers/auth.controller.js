const authService = require('../services/auth.service');
const ApiResponse = require('../utils/apiResponse');

class AuthController {
    /**
     * POST /auth/signup
     */
    async signup(req, res, next) {
        try {
            const result = await authService.signup(req.body);
            return ApiResponse.created(res, result, 'User registered successfully');
        } catch (error) {
            if (error.status) {
                return ApiResponse.error(res, error.message, error.status);
            }
            next(error);
        }
    }

    /**
     * POST /auth/login
     */
    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const ipAddress = req.ip || req.connection.remoteAddress;
            const result = await authService.login(email, password, ipAddress);
            return ApiResponse.success(res, result, 'Login successful');
        } catch (error) {
            if (error.status) {
                return ApiResponse.error(res, error.message, error.status);
            }
            next(error);
        }
    }

    /**
     * POST /auth/refresh-token
     */
    async refreshToken(req, res, next) {
        try {
            const { refreshToken } = req.body;
            const result = await authService.refreshToken(refreshToken);
            return ApiResponse.success(res, result, 'Token refreshed successfully');
        } catch (error) {
            if (error.status) {
                return ApiResponse.error(res, error.message, error.status);
            }
            next(error);
        }
    }

    /**
     * POST /auth/forgot-password
     */
    async forgotPassword(req, res, next) {
        try {
            const { email } = req.body;
            const result = await authService.forgotPassword(email);
            return ApiResponse.success(res, null, result.message);
        } catch (error) {
            next(error);
        }
    }

    /**
     * POST /auth/reset-password
     */
    async resetPassword(req, res, next) {
        try {
            const { token, password } = req.body;
            const result = await authService.resetPassword(token, password);
            return ApiResponse.success(res, null, result.message);
        } catch (error) {
            if (error.status) {
                return ApiResponse.error(res, error.message, error.status);
            }
            next(error);
        }
    }

    /**
     * POST /auth/logout
     */
    async logout(req, res, next) {
        try {
            const { refreshToken } = req.body;
            const result = await authService.logout(refreshToken);
            return ApiResponse.success(res, null, result.message);
        } catch (error) {
            next(error);
        }
    }

    /**
     * POST /auth/change-password
     */
    async changePassword(req, res, next) {
        try {
            const { currentPassword, newPassword } = req.body;
            const result = await authService.changePassword(req.user.id, currentPassword, newPassword);
            return ApiResponse.success(res, null, result.message);
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }
}

module.exports = new AuthController();
