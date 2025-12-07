const trainerService = require('../services/trainer.service');
const ApiResponse = require('../utils/apiResponse');

class TrainerController {
    /**
     * POST /trainers
     */
    async create(req, res, next) {
        try {
            const trainer = await trainerService.create(req.body);
            return ApiResponse.created(res, trainer, 'Trainer created successfully');
        } catch (error) {
            if (error.status) {
                return ApiResponse.error(res, error.message, error.status);
            }
            next(error);
        }
    }

    /**
     * GET /trainers
     */
    async getAll(req, res, next) {
        try {
            const result = await trainerService.getAll(req.query);
            return ApiResponse.success(res, result);
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /trainers/:id
     */
    async getById(req, res, next) {
        try {
            const trainer = await trainerService.getById(req.params.id);
            return ApiResponse.success(res, trainer);
        } catch (error) {
            if (error.status) {
                return ApiResponse.error(res, error.message, error.status);
            }
            next(error);
        }
    }

    /**
     * GET /trainers/:id/members
     */
    async getMembers(req, res, next) {
        try {
            const result = await trainerService.getMembers(req.params.id);
            return ApiResponse.success(res, result);
        } catch (error) {
            if (error.status) {
                return ApiResponse.error(res, error.message, error.status);
            }
            next(error);
        }
    }
}

module.exports = new TrainerController();
