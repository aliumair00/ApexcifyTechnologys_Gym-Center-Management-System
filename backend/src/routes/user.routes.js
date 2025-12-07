const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

// All routes require authentication
router.use(verifyToken);

// Profile routes (any authenticated user)
router.get('/profile', userController.getProfile);
router.put('/profile', userController.updateProfile);

// User management (Admin only)
router.post('/', verifyRole('admin'), userController.create);
router.get('/', verifyRole('admin'), userController.getAll);
router.get('/:id', verifyRole('admin'), userController.getById);
router.put('/:id', verifyRole('admin'), userController.update);
router.delete('/:id', verifyRole('admin'), userController.delete);

// Member management (Admin only)
router.post('/members', verifyRole('admin'), userController.createMember);
router.put('/members/:id/assign-trainer', verifyRole('admin'), userController.assignTrainer);

module.exports = router;
