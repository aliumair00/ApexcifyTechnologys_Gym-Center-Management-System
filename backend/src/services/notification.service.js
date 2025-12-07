const { sendEmail } = require('../utils/sendEmail');

class NotificationService {
    /**
     * Send email notification
     */
    async sendEmailNotification(data) {
        const { to, subject, message, html } = data;

        const result = await sendEmail({
            to,
            subject,
            text: message,
            html: html || `<p>${message}</p>`
        });

        if (!result.success) {
            throw { status: 500, message: 'Failed to send email' };
        }

        return { type: 'email', to, subject, sent: true };
    }

    /**
     * Send SMS notification (Mock implementation)
     * In production, integrate with Twilio, Nexmo, etc.
     */
    async sendSMSNotification(data) {
        const { to, message } = data;

        // Mock SMS sending
        console.log(`📱 SMS to ${to}: ${message}`);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 100));

        return {
            type: 'sms',
            to,
            message,
            sent: true,
            provider: 'mock',
            note: 'SMS service is in mock mode. Integrate Twilio for production.'
        };
    }

    /**
     * Send bulk email notifications
     */
    async sendBulkEmail(data) {
        const { recipients, subject, message, html } = data;

        const results = await Promise.allSettled(
            recipients.map(to =>
                sendEmail({ to, subject, text: message, html })
            )
        );

        const sent = results.filter(r => r.status === 'fulfilled' && r.value.success).length;
        const failed = results.length - sent;

        return {
            type: 'bulk_email',
            total: recipients.length,
            sent,
            failed
        };
    }

    /**
     * Send class reminder notification
     */
    async sendClassReminder(classData, members) {
        const { name, schedule } = classData;
        const subject = `Reminder: ${name} class today`;
        const message = `Don't forget! Your ${name} class is scheduled for ${schedule.startTime} today.`;

        const html = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #46f20d;">Class Reminder 🏋️</h2>
                <p>Don't forget! Your <strong>${name}</strong> class is scheduled for today.</p>
                <p><strong>Time:</strong> ${schedule.startTime} - ${schedule.endTime}</p>
                <p>See you there!</p>
                <p style="color: #666;">- The FitPulse Team</p>
            </div>
        `;

        return await this.sendBulkEmail({
            recipients: members.map(m => m.email),
            subject,
            message,
            html
        });
    }

    /**
     * Send subscription expiry notification
     */
    async sendSubscriptionExpiry(member, daysLeft) {
        const subject = `Your FitPulse subscription expires in ${daysLeft} days`;
        const html = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #46f20d;">Subscription Reminder</h2>
                <p>Hi ${member.name},</p>
                <p>Your FitPulse subscription will expire in <strong>${daysLeft} days</strong>.</p>
                <p>Renew now to continue enjoying all the benefits!</p>
                <a href="${process.env.FRONTEND_URL}/pricing" style="display: inline-block; padding: 12px 24px; background-color: #46f20d; color: #121212; text-decoration: none; border-radius: 8px; font-weight: bold;">
                    Renew Now
                </a>
                <p style="color: #666; margin-top: 20px;">- The FitPulse Team</p>
            </div>
        `;

        return await this.sendEmailNotification({
            to: member.email,
            subject,
            message: `Your subscription expires in ${daysLeft} days. Renew now!`,
            html
        });
    }
}

module.exports = new NotificationService();
