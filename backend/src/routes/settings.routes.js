const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settings.controller');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

// Protected routes
router.use(verifyToken);

// Get permissions (Admin/Trainer might need this to know what they can do, or just Admin for editing)
router.get('/permissions', settingsController.getRolePermissions);

// Update permissions (Admin only)
router.put('/permissions', verifyRole('admin'), settingsController.updateRolePermissions);

module.exports = router;
