const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendance.controller');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

router.use(verifyToken);

// Generate QR code for member
router.get('/qr/:memberId', attendanceController.generateQR);

// Mark attendance (check-in/check-out)
router.post('/mark', verifyRole('admin', 'trainer'), attendanceController.markAttendance);

// Get attendance history for a member
router.get('/history/:id', attendanceController.getHistory);

// Get today's attendance (Admin only)
router.get('/today', verifyRole('admin'), attendanceController.getTodayAttendance);

module.exports = router;
