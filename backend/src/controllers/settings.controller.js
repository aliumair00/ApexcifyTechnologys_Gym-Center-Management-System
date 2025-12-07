const settingsService = require('../services/settings.service');
const ApiResponse = require('../utils/apiResponse');

class SettingsController {
    /**
     * Get role permissions
     */
    async getRolePermissions(req, res, next) {
        try {
            // Default permissions if not set in DB
            const defaultPermissions = {
                admin: { all: true },
                trainer: {
                    viewMemberProfiles: true,
                    editMemberProfiles: true,
                    viewAttendanceRecords: true,
                    createNewClasses: false
                },
                member: {
                    viewMemberProfiles: false
                }
            };

            const setting = await settingsService.getSetting('role_permissions');
            return ApiResponse.success(res, setting ? setting.value : defaultPermissions);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Update role permissions
     */
    async updateRolePermissions(req, res, next) {
        try {
            const result = await settingsService.updateSetting('role_permissions', req.body, req.user.id);
            return ApiResponse.success(res, result.value, 'Permissions updated successfully');
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new SettingsController();
