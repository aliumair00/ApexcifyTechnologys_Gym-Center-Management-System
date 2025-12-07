const notificationService = require('../services/notification.service');
const ApiResponse = require('../utils/apiResponse');

class NotificationController {
    async sendEmail(req, res, next) {
        try {
            const result = await notificationService.sendEmailNotification(req.body);
            return ApiResponse.success(res, result, 'Email sent successfully');
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async sendSMS(req, res, next) {
        try {
            const result = await notificationService.sendSMSNotification(req.body);
            return ApiResponse.success(res, result, 'SMS sent successfully');
        } catch (error) {
            if (error.status) return ApiResponse.error(res, error.message, error.status);
            next(error);
        }
    }

    async sendBulkEmail(req, res, next) {
        try {
            const result = await notificationService.sendBulkEmail(req.body);
            return ApiResponse.success(res, result, 'Bulk email sent');
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new NotificationController();
