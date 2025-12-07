const SystemSetting = require('../models/SystemSetting');

class SettingsService {
    /**
     * Get a setting by key
     */
    async getSetting(key) {
        return await SystemSetting.findOne({ key });
    }

    /**
     * Update a setting
     */
    async updateSetting(key, value, userId) {
        return await SystemSetting.findOneAndUpdate(
            { key },
            {
                key,
                value,
                updatedBy: userId
            },
            { new: true, upsert: true } // Create if not exists
        );
    }

    /**
     * Get all settings (internal use)
     */
    async getAllSettings() {
        return await SystemSetting.find();
    }
}

module.exports = new SettingsService();
