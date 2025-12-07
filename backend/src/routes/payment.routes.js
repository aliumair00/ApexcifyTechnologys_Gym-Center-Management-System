const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/payment.controller');
const verifyToken = require('../middlewares/verifyToken');

const verifyRole = require('../middlewares/verifyRole');

// Webhook (no auth required - Stripe calls this)
router.post('/webhook', paymentController.webhook);

// Protected routes
router.use(verifyToken);

// Revenue Stats (Admin only)
router.get('/stats', verifyRole('admin'), paymentController.getStats);

// Create checkout session
router.post('/checkout', paymentController.checkout);

// Get payment history
router.get('/history/:userId?', paymentController.getHistory);

module.exports = router;
