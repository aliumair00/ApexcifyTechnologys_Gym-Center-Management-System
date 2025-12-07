/**
 * Standard API Response utility
 */
class ApiResponse {
    static success(res, data = null, message = 'Success', statusCode = 200) {
        return res.status(statusCode).json({
            success: true,
            message,
            data
        });
    }

    static error(res, message = 'Error', statusCode = 400, errors = null) {
        const response = {
            success: false,
            message
        };
        if (errors) {
            response.errors = errors;
        }
        return res.status(statusCode).json(response);
    }

    static created(res, data, message = 'Created successfully') {
        return this.success(res, data, message, 201);
    }

    static notFound(res, message = 'Resource not found') {
        return this.error(res, message, 404);
    }

    static unauthorized(res, message = 'Unauthorized') {
        return this.error(res, message, 401);
    }

    static forbidden(res, message = 'Forbidden') {
        return this.error(res, message, 403);
    }

    static validationError(res, errors, message = 'Validation failed') {
        return this.error(res, message, 422, errors);
    }

    static serverError(res, message = 'Internal server error') {
        return this.error(res, message, 500);
    }
}

module.exports = ApiResponse;
