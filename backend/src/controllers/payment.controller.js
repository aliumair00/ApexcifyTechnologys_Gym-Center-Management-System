const paymentService = require('../services/payment.service');
const ApiResponse = require('../utils/apiResponse');

class PaymentController {
    async checkout(req, res, next) {
        try {
            const result = await paymentService.createCheckout(req.user.id, req.body);
            return ApiResponse.success(res, result, 'Checkout session created');
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async webhook(req, res, next) {
        try {
            const sig = req.headers['stripe-signature'];
            const event = req.body; // In production, verify signature

            const result = await paymentService.handleWebhook(event);
            return res.json(result);
        } catch (error) {
            next(error);
        }
    }

    async getHistory(req, res, next) {
        try {
            const userId = req.params.userId || req.user.id;
            const result = await paymentService.getHistory(userId, req.query);
            return ApiResponse.success(res, result);
        } catch (error) {
            next(error);
        }
    }

    async getStats(req, res, next) {
        try {
            const result = await paymentService.getStats(req.query);
            return ApiResponse.success(res, result);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new PaymentController();
