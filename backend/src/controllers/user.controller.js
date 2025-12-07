const userService = require('../services/user.service');
const ApiResponse = require('../utils/apiResponse');

class UserController {
    /**
     * GET /users
     */
    async getAll(req, res, next) {
        try {
            const result = await userService.getAll(req.query);
            return ApiResponse.success(res, result);
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /users/:id
     */
    async getById(req, res, next) {
        try {
            const user = await userService.getById(req.params.id);
            return ApiResponse.success(res, user);
        } catch (error) {
            if (error.status) {
                return ApiResponse.error(res, error.message, error.status);
            }
            next(error);
        }
    }

    /**
     * PUT /users/:id
     */
    async update(req, res, next) {
        try {
            const user = await userService.update(req.params.id, req.body);
            return ApiResponse.success(res, user, 'User updated successfully');
        } catch (error) {
            if (error.status) {
                return ApiResponse.error(res, error.message, error.status);
            }
            next(error);
        }
    }

    /**
     * DELETE /users/:id
     */
    async delete(req, res, next) {
        try {
            const result = await userService.delete(req.params.id);
            return ApiResponse.success(res, null, result.message);
        } catch (error) {
            if (error.status) {
                return ApiResponse.error(res, error.message, error.status);
            }
            next(error);
        }
    }

    /**
     * GET /users/profile (current user)
     */
    async getProfile(req, res, next) {
        try {
            const user = await userService.getProfile(req.user.id);
            return ApiResponse.success(res, user);
        } catch (error) {
            next(error);
        }
    }

    /**
     * PUT /users/profile (update current user)
     */
    async updateProfile(req, res, next) {
        try {
            console.log('Update Profile Request Body:', req.body);
            console.log('Update Profile User ID:', req.user.id);
            const user = await userService.updateProfile(req.user.id, req.body);
            return ApiResponse.success(res, user, 'Profile updated successfully');
        } catch (error) {
            next(error);
        }
    }

    /**
     * POST /members (Admin only)
     */
    async createMember(req, res, next) {
        try {
            const member = await userService.createMember(req.body);
            return ApiResponse.created(res, member, 'Member created successfully');
        } catch (error) {
            if (error.status) {
                return ApiResponse.error(res, error.message, error.status);
            }
            next(error);
        }
    }

    /**
     * PUT /members/:id/assign-trainer
     */
    async assignTrainer(req, res, next) {
        try {
            const { trainerId } = req.body;
            const member = await userService.assignTrainer(req.params.id, trainerId);
            return ApiResponse.success(res, member, 'Trainer assigned successfully');
        } catch (error) {
            if (error.status) {
                return ApiResponse.error(res, error.message, error.status);
            }
            next(error);
        }
    }

    /**
     * POST /users (Admin only, generic)
     */
    async create(req, res, next) {
        try {
            const user = await userService.createUser(req.body);
            return ApiResponse.created(res, user, 'User created successfully');
        } catch (error) {
            if (error.status) {
                return ApiResponse.error(res, error.message, error.status);
            }
            next(error);
        }
    }
}

module.exports = new UserController();
