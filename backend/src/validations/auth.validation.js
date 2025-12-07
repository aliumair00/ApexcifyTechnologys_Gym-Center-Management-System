const { body, param, query } = require('express-validator');

const authValidation = {
    signup: [
        body('name')
            .trim()
            .notEmpty().withMessage('Name is required')
            .isLength({ min: 2, max: 50 }).withMessage('Name must be 2-50 characters'),
        body('email')
            .trim()
            .notEmpty().withMessage('Email is required')
            .isEmail().withMessage('Invalid email format')
            .normalizeEmail(),
        body('password')
            .notEmpty().withMessage('Password is required')
            .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
        body('role')
            .optional()
            .isIn(['admin', 'trainer', 'member']).withMessage('Invalid role')
    ],
    login: [
        body('email')
            .trim()
            .notEmpty().withMessage('Email is required')
            .isEmail().withMessage('Invalid email format'),
        body('password')
            .notEmpty().withMessage('Password is required')
    ],
    refreshToken: [
        body('refreshToken')
            .notEmpty().withMessage('Refresh token is required')
    ],
    forgotPassword: [
        body('email')
            .trim()
            .notEmpty().withMessage('Email is required')
            .isEmail().withMessage('Invalid email format')
    ],
    resetPassword: [
        body('token')
            .notEmpty().withMessage('Reset token is required'),
        body('password')
            .notEmpty().withMessage('Password is required')
            .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    ]
};

module.exports = authValidation;
