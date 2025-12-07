const planService = require('../services/plan.service');
const ApiResponse = require('../utils/apiResponse');

class PlanController {
    // ==================== WORKOUT PLANS ====================

    async createWorkoutPlan(req, res, next) {
        try {
            const plan = await planService.createWorkoutPlan(req.body, req.user.id);
            return ApiResponse.created(res, plan, 'Workout plan created successfully');
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async getWorkoutPlans(req, res, next) {
        try {
            const result = await planService.getWorkoutPlans(req.query);
            return ApiResponse.success(res, result);
        } catch (error) {
            next(error);
        }
    }

    async getWorkoutPlanById(req, res, next) {
        try {
            const plan = await planService.getWorkoutPlanById(req.params.id);
            return ApiResponse.success(res, plan);
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    // ==================== DIET PLANS ====================

    async createDietPlan(req, res, next) {
        try {
            const plan = await planService.createDietPlan(req.body, req.user.id);
            return ApiResponse.created(res, plan, 'Diet plan created successfully');
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async getDietPlans(req, res, next) {
        try {
            const result = await planService.getDietPlans(req.query);
            return ApiResponse.success(res, result);
        } catch (error) {
            next(error);
        }
    }

    async getDietPlanById(req, res, next) {
        try {
            const plan = await planService.getDietPlanById(req.params.id);
            return ApiResponse.success(res, plan);
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    // ==================== ASSIGN PLANS ====================

    async assignPlan(req, res, next) {
        try {
            const { planId, memberId, type } = req.body;
            const plan = await planService.assignPlan(planId, memberId, type);
            return ApiResponse.success(res, plan, 'Plan assigned successfully');
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async getMemberPlans(req, res, next) {
        try {
            const plans = await planService.getMemberPlans(req.params.id);
            return ApiResponse.success(res, plans);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new PlanController();
