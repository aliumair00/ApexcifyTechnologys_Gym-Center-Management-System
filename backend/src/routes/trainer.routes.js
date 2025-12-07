const express = require('express');
const router = express.Router();
const trainerController = require('../controllers/trainer.controller');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

// All routes require authentication
router.use(verifyToken);

// Create trainer (Admin only)
router.post('/', verifyRole('admin'), trainerController.create);

// Get all trainers (Any authenticated user)
router.get('/', trainerController.getAll);

// Get trainer by ID
router.get('/:id', trainerController.getById);

// Get members assigned to trainer (Admin or the trainer themselves)
router.get('/:id/members', verifyRole('admin', 'trainer'), trainerController.getMembers);

module.exports = router;
