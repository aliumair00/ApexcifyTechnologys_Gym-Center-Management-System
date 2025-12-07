const nodemailer = require('nodemailer');

/**
 * Create email transporter
 */
const createTransporter = () => {
    return nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        port: process.env.EMAIL_PORT || 587,
        secure: false,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
};

/**
 * Send email
 */
const sendEmail = async ({ to, subject, text, html }) => {
    try {
        const transporter = createTransporter();

        const mailOptions = {
            from: `"FitPulse" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            text,
            html
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent:', info.messageId);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('Email error:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Send password reset email
 */
const sendPasswordResetEmail = async (email, resetToken) => {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #46f20d;">FitPulse Password Reset</h2>
            <p>You requested a password reset. Click the button below to reset your password:</p>
            <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #46f20d; color: #121212; text-decoration: none; border-radius: 8px; font-weight: bold;">
                Reset Password
            </a>
            <p style="margin-top: 20px; color: #666;">This link will expire in 1 hour.</p>
            <p style="color: #666;">If you didn't request this, please ignore this email.</p>
        </div>
    `;

    return await sendEmail({
        to: email,
        subject: 'FitPulse - Password Reset Request',
        text: `Reset your password: ${resetUrl}`,
        html
    });
};

/**
 * Send welcome email
 */
const sendWelcomeEmail = async (email, name) => {
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #46f20d;">Welcome to FitPulse! 🎉</h2>
            <p>Hi ${name},</p>
            <p>Thank you for joining FitPulse! We're excited to have you on board.</p>
            <p>Start your fitness journey today by exploring our features:</p>
            <ul>
                <li>Track your workouts</li>
                <li>Follow personalized diet plans</li>
                <li>Book classes with top trainers</li>
                <li>Monitor your progress</li>
            </ul>
            <p>Let's achieve your fitness goals together!</p>
            <p style="color: #666;">- The FitPulse Team</p>
        </div>
    `;

    return await sendEmail({
        to: email,
        subject: 'Welcome to FitPulse!',
        text: `Welcome to FitPulse, ${name}!`,
        html
    });
};

module.exports = {
    sendEmail,
    sendPasswordResetEmail,
    sendWelcomeEmail
};
