const Subscription = require('../models/Subscription');

class SubscriptionService {
    /**
     * Create subscription (manual)
     */
    async create(subscriptionData) {
        const endDate = new Date();
        if (subscriptionData.billingCycle === 'annual') {
            endDate.setFullYear(endDate.getFullYear() + 1);
        } else {
            endDate.setMonth(endDate.getMonth() + 1);
        }

        subscriptionData.endDate = endDate;
        subscriptionData.status = 'active';

        const subscription = await Subscription.create(subscriptionData);
        return subscription;
    }

    /**
     * Get subscription history for member
     */
    async getHistory(memberId, query = {}) {
        const { status, page = 1, limit = 10 } = query;

        const filter = { member: memberId };
        if (status) filter.status = status;

        const skip = (page - 1) * limit;

        const [subscriptions, total] = await Promise.all([
            Subscription.find(filter)
                .skip(skip)
                .limit(parseInt(limit))
                .sort({ createdAt: -1 }),
            Subscription.countDocuments(filter)
        ]);

        return {
            subscriptions,
            pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) }
        };
    }

    /**
     * Get active subscription
     */
    async getActive(memberId) {
        const subscription = await Subscription.findOne({
            member: memberId,
            status: 'active',
            endDate: { $gt: new Date() }
        });

        return subscription;
    }

    /**
     * Cancel subscription
     */
    async cancel(subscriptionId, memberId) {
        const subscription = await Subscription.findOneAndUpdate(
            { _id: subscriptionId, member: memberId },
            { status: 'cancelled' },
            { new: true }
        );

        if (!subscription) {
            throw { status: 404, message: 'Subscription not found' };
        }

        return subscription;
    }

    /**
     * Get all subscriptions (admin)
     */
    async getAll(query = {}) {
        const { status, plan, page = 1, limit = 10 } = query;

        const filter = {};
        if (status) filter.status = status;
        if (plan) filter.plan = plan;

        const skip = (page - 1) * limit;

        const [subscriptions, total] = await Promise.all([
            Subscription.find(filter)
                .populate('member', 'name email')
                .skip(skip)
                .limit(parseInt(limit))
                .sort({ createdAt: -1 }),
            Subscription.countDocuments(filter)
        ]);

        return {
            subscriptions,
            pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) }
        };
    }
}

module.exports = new SubscriptionService();
