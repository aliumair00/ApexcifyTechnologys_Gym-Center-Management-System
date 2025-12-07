const crypto = require('crypto');
const User = require('../models/User');
const RefreshToken = require('../models/RefreshToken');
const { generateTokens, verifyRefreshToken } = require('../utils/generateTokens');
const { sendPasswordResetEmail, sendWelcomeEmail } = require('../utils/sendEmail');

class AuthService {
    /**
     * Register a new user
     */
    async signup(userData) {
        const { name, email, password, role } = userData;

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            throw { status: 400, message: 'Email already registered' };
        }

        // Create user
        const user = await User.create({ name, email, password, role });

        // Generate tokens
        const tokens = await generateTokens(user);

        // Send welcome email (non-blocking)
        sendWelcomeEmail(email, name).catch(console.error);

        return {
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            ...tokens
        };
    }

    /**
     * Login user
     */
    async login(email, password, ipAddress) {
        // Find user with password
        const user = await User.findOne({ email }).select('+password');

        if (!user) {
            throw { status: 401, message: 'Invalid email or password' };
        }

        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            throw { status: 401, message: 'Invalid email or password' };
        }

        if (!user.isActive) {
            throw { status: 401, message: 'Account is deactivated' };
        }

        // Generate tokens
        const tokens = await generateTokens(user, ipAddress);

        return {
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            ...tokens
        };
    }

    /**
     * Refresh access token
     */
    async refreshToken(token) {
        // Verify refresh token
        const decoded = verifyRefreshToken(token);
        if (!decoded) {
            throw { status: 401, message: 'Invalid refresh token' };
        }

        // Find token in database
        const storedToken = await RefreshToken.findOne({
            token,
            user: decoded.id,
            expiresAt: { $gt: new Date() }
        });

        if (!storedToken) {
            throw { status: 401, message: 'Refresh token not found or expired' };
        }

        // Get user
        const user = await User.findById(decoded.id);
        if (!user || !user.isActive) {
            throw { status: 401, message: 'User not found or inactive' };
        }

        // Delete old refresh token
        await RefreshToken.deleteOne({ _id: storedToken._id });

        // Generate new tokens
        const tokens = await generateTokens(user);

        return tokens;
    }

    /**
     * Forgot password - send reset email
     */
    async forgotPassword(email) {
        const user = await User.findOne({ email });

        if (!user) {
            // Don't reveal if email exists
            return { message: 'If email exists, reset link will be sent' };
        }

        // Generate reset token
        const resetToken = crypto.randomBytes(32).toString('hex');
        const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

        // Save to user
        user.passwordResetToken = hashedToken;
        user.passwordResetExpires = Date.now() + 3600000; // 1 hour
        await user.save();

        // Send email
        await sendPasswordResetEmail(email, resetToken);

        return { message: 'Password reset email sent' };
    }

    /**
     * Reset password
     */
    async resetPassword(token, newPassword) {
        // Hash the token to compare
        const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

        // Find user with valid token
        const user = await User.findOne({
            passwordResetToken: hashedToken,
            passwordResetExpires: { $gt: Date.now() }
        });

        if (!user) {
            throw { status: 400, message: 'Invalid or expired reset token' };
        }

        // Update password
        user.password = newPassword;
        user.passwordResetToken = undefined;
        user.passwordResetExpires = undefined;
        await user.save();

        // Invalidate all refresh tokens
        await RefreshToken.deleteMany({ user: user._id });

        return { message: 'Password reset successful' };
    }

    /**
     * Logout - invalidate refresh token
     */
    async logout(refreshToken) {
        await RefreshToken.deleteOne({ token: refreshToken });
        return { message: 'Logged out successfully' };
    }

    /**
     * Change Password
     */
    async changePassword(userId, currentPassword, newPassword) {
        const user = await User.findById(userId).select('+password');
        if (!user) {
            throw { status: 404, message: 'User not found' };
        }

        const isMatch = await user.comparePassword(currentPassword);
        if (!isMatch) {
            throw { status: 401, message: 'Invalid current password' };
        }

        user.password = newPassword;
        await user.save();

        return { message: 'Password updated successfully' };
    }
}

module.exports = new AuthService();
