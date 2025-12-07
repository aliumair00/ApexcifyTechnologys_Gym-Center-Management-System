const classService = require('../services/class.service');
const ApiResponse = require('../utils/apiResponse');

class ClassController {
    async create(req, res, next) {
        try {
            const newClass = await classService.create(req.body, req.user.id);
            return ApiResponse.created(res, newClass, 'Class created successfully');
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const result = await classService.getAll(req.query);
            return ApiResponse.success(res, result);
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const classItem = await classService.getById(req.params.id);
            return ApiResponse.success(res, classItem);
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async book(req, res, next) {
        try {
            const { classId } = req.body;
            const classItem = await classService.book(classId, req.user.id);
            return ApiResponse.success(res, classItem, 'Class booked successfully');
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async cancelBooking(req, res, next) {
        try {
            const classItem = await classService.cancelBooking(req.params.id, req.user.id);
            return ApiResponse.success(res, classItem, 'Booking cancelled successfully');
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async getAttendance(req, res, next) {
        try {
            const result = await classService.getAttendance(req.params.id);
            return ApiResponse.success(res, result);
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }
}

module.exports = new ClassController();
