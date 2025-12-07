const Stripe = require('stripe');
const Payment = require('../models/Payment');
const Subscription = require('../models/Subscription');
const User = require('../models/User');

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

class PaymentService {
    /**
     * Create checkout session
     */
    async createCheckout(userId, planDetails) {
        const { plan, billingCycle } = planDetails;

        const user = await User.findById(userId);
        if (!user) {
            throw { status: 404, message: 'User not found' };
        }

        // Define plan prices
        const prices = {
            basic: { monthly: 2900, annual: 27840 },      // $29/mo or $278.40/yr
            pro: { monthly: 7900, annual: 75840 },         // $79/mo or $758.40/yr
            enterprise: { monthly: 19900, annual: 191040 } // $199/mo or $1910.40/yr
        };

        const amount = prices[plan]?.[billingCycle];
        if (!amount) {
            throw { status: 400, message: 'Invalid plan or billing cycle' };
        }

        // Create Stripe checkout session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            mode: 'payment',
            customer_email: user.email,
            line_items: [{
                price_data: {
                    currency: 'usd',
                    product_data: {
                        name: `FitPulse ${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan`,
                        description: `${billingCycle === 'annual' ? 'Annual' : 'Monthly'} subscription`
                    },
                    unit_amount: amount
                },
                quantity: 1
            }],
            metadata: {
                userId: userId.toString(),
                plan,
                billingCycle
            },
            success_url: `${process.env.FRONTEND_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.FRONTEND_URL}/payment/cancel`
        });

        // Create pending payment record
        await Payment.create({
            user: userId,
            amount: amount / 100,
            status: 'pending',
            stripePaymentId: session.id,
            description: `${plan} plan - ${billingCycle}`
        });

        return { sessionId: session.id, url: session.url };
    }

    /**
     * Handle Stripe webhook
     */
    async handleWebhook(event) {
        switch (event.type) {
            case 'checkout.session.completed': {
                const session = event.data.object;
                const { userId, plan, billingCycle } = session.metadata;

                // Update payment status
                await Payment.findOneAndUpdate(
                    { stripePaymentId: session.id },
                    {
                        status: 'completed',
                        stripeCustomerId: session.customer
                    }
                );

                // Create subscription
                const endDate = new Date();
                endDate.setMonth(endDate.getMonth() + (billingCycle === 'annual' ? 12 : 1));

                await Subscription.create({
                    member: userId,
                    plan,
                    price: session.amount_total / 100,
                    billingCycle,
                    status: 'active',
                    endDate,
                    stripeCustomerId: session.customer
                });

                break;
            }
            case 'payment_intent.payment_failed': {
                const paymentIntent = event.data.object;
                await Payment.findOneAndUpdate(
                    { stripePaymentId: paymentIntent.id },
                    { status: 'failed' }
                );
                break;
            }
        }

        return { received: true };
    }

    /**
     * Get payment history
     */
    async getHistory(userId, query = {}) {
        const { page = 1, limit = 10 } = query;
        const skip = (page - 1) * limit;

        const [payments, total] = await Promise.all([
            Payment.find({ user: userId })
                .skip(skip)
                .limit(parseInt(limit))
                .sort({ createdAt: -1 }),
            Payment.countDocuments({ user: userId })
        ]);

        return {
            payments,
            pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) }
        };
    }

    /**
     * Get revenue statistics
     */
    async getStats(query = {}) {
        const { period = '90' } = query; // Default 90 days
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - parseInt(period));

        // 1. Total Revenue (All time)
        const totalRevenueResult = await Payment.aggregate([
            { $match: { status: 'completed' } },
            { $group: { _id: null, total: { $sum: "$amount" } } }
        ]);
        const totalRevenue = totalRevenueResult[0]?.total || 0;

        // 2. Monthly Trends (Last 12 months)
        const monthlyTrends = await Payment.aggregate([
            {
                $match: {
                    status: 'completed',
                    createdAt: { $gte: startDate }
                }
            },
            {
                $group: {
                    _id: { $month: "$createdAt" },
                    total: { $sum: "$amount" },
                    monthName: { $first: { $dateToString: { format: "%b", date: "$createdAt" } } }
                }
            },
            { $sort: { "_id": 1 } }
        ]);

        // 3. Revenue Sources (Monthly vs Annual)
        const revenueSources = await Payment.aggregate([
            { $match: { status: 'completed' } },
            {
                $project: {
                    amount: 1,
                    source: {
                        $cond: { if: { $regexMatch: { input: "$description", regex: /monthly/i } }, then: "Monthly", else: "Annual" }
                    }
                }
            },
            {
                $group: {
                    _id: "$source",
                    total: { $sum: "$amount" }
                }
            }
        ]);

        // 4. Revenue by Plan (Basic, Pro, Enterprise)
        const revenueByPlan = await Payment.aggregate([
            { $match: { status: 'completed' } },
            {
                $project: {
                    amount: 1,
                    // Extract plan name from description "basic plan - monthly" -> "basic"
                    plan: {
                        $arrayElemAt: [{ $split: ["$description", " "] }, 0]
                    }
                }
            },
            {
                $group: {
                    _id: "$plan",
                    total: { $sum: "$amount" }
                }
            }
        ]);

        return {
            totalRevenue,
            monthlyTrends,
            revenueSources,
            revenueByPlan
        };
    }
}

module.exports = new PaymentService();
