const attendanceService = require('../services/attendance.service');
const ApiResponse = require('../utils/apiResponse');

class AttendanceController {
    async generateQR(req, res, next) {
        try {
            const result = await attendanceService.generateQR(req.params.memberId);
            return ApiResponse.success(res, result);
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async markAttendance(req, res, next) {
        try {
            const { memberId, classId, method } = req.body;
            const result = await attendanceService.markAttendance(memberId, classId, method);
            const message = result.action === 'checkin' ? 'Checked in successfully' : 'Checked out successfully';
            return ApiResponse.success(res, result, message);
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async getHistory(req, res, next) {
        try {
            const result = await attendanceService.getHistory(req.params.id, req.query);
            return ApiResponse.success(res, result);
        } catch (error) {
            next(error);
        }
    }

    async getTodayAttendance(req, res, next) {
        try {
            const result = await attendanceService.getTodayAttendance();
            return ApiResponse.success(res, result);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AttendanceController();
