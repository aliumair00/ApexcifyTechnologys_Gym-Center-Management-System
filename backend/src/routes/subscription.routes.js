const express = require('express');
const router = express.Router();
const subscriptionController = require('../controllers/subscription.controller');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

router.use(verifyToken);

// Create subscription (Admin)
router.post('/', verifyRole('admin'), subscriptionController.create);

// Get all subscriptions (Admin)
router.get('/', verifyRole('admin'), subscriptionController.getAll);

// Get active subscription (Member)
router.get('/active', subscriptionController.getActive);

// Get subscription history for member
router.get('/history/:memberId', subscriptionController.getHistory);

// Cancel subscription
router.put('/:id/cancel', subscriptionController.cancel);

module.exports = router;
