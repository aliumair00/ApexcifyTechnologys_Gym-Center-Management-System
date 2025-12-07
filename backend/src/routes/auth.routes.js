const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const authValidation = require('../validations/auth.validation');
const validate = require('../middlewares/validate');

// POST /auth/signup
router.post('/signup', authValidation.signup, validate, authController.signup);

// POST /auth/login
router.post('/login', authValidation.login, validate, authController.login);

// POST /auth/refresh-token
router.post('/refresh-token', authValidation.refreshToken, validate, authController.refreshToken);

// POST /auth/forgot-password
router.post('/forgot-password', authValidation.forgotPassword, validate, authController.forgotPassword);

// POST /auth/reset-password
router.post('/reset-password', authValidation.resetPassword, validate, authController.resetPassword);

const verifyToken = require('../middlewares/verifyToken');

// Protected routes
router.post('/change-password', verifyToken, authController.changePassword);

// POST /auth/logout
router.post('/logout', authController.logout);

module.exports = router;
