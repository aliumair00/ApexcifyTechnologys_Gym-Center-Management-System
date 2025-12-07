const express = require('express');
const router = express.Router();
const classController = require('../controllers/class.controller');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

router.use(verifyToken);

// Create class (Admin/Trainer)
router.post('/', verifyRole('admin', 'trainer'), classController.create);

// Get all classes
router.get('/', classController.getAll);

// Get class by ID
router.get('/:id', classController.getById);

// Book a class (Member)
router.post('/book', verifyRole('member'), classController.book);

// Cancel booking
router.delete('/:id/cancel', verifyRole('member'), classController.cancelBooking);

// Get class attendance (Admin/Trainer)
router.get('/:id/attendance', verifyRole('admin', 'trainer'), classController.getAttendance);

module.exports = router;
