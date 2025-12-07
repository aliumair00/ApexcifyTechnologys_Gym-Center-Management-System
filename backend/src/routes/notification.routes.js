const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notification.controller');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

router.use(verifyToken);
router.use(verifyRole('admin')); // Only admin can send notifications

// Send email
router.post('/email', notificationController.sendEmail);

// Send SMS
router.post('/sms', notificationController.sendSMS);

// Send bulk email
router.post('/email/bulk', notificationController.sendBulkEmail);

module.exports = router;
