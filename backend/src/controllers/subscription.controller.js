const subscriptionService = require('../services/subscription.service');
const ApiResponse = require('../utils/apiResponse');

class SubscriptionController {
    async create(req, res, next) {
        try {
            const subscription = await subscriptionService.create(req.body);
            return ApiResponse.created(res, subscription, 'Subscription created successfully');
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async getHistory(req, res, next) {
        try {
            const result = await subscriptionService.getHistory(req.params.memberId, req.query);
            return ApiResponse.success(res, result);
        } catch (error) {
            next(error);
        }
    }

    async getActive(req, res, next) {
        try {
            const subscription = await subscriptionService.getActive(req.user.id);
            return ApiResponse.success(res, subscription);
        } catch (error) {
            next(error);
        }
    }

    async cancel(req, res, next) {
        try {
            const subscription = await subscriptionService.cancel(req.params.id, req.user.id);
            return ApiResponse.success(res, subscription, 'Subscription cancelled');
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const result = await subscriptionService.getAll(req.query);
            return ApiResponse.success(res, result);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new SubscriptionController();
