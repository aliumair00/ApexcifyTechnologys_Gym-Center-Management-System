const WorkoutPlan = require('../models/WorkoutPlan');
const DietPlan = require('../models/DietPlan');
const User = require('../models/User');

class PlanService {
    // ==================== WORKOUT PLANS ====================

    /**
     * Create workout plan (Trainer/Admin)
     */
    async createWorkoutPlan(planData, userId) {
        planData.createdBy = userId;
        const plan = await WorkoutPlan.create(planData);
        return plan;
    }

    /**
     * Get all workout plans
     */
    async getWorkoutPlans(query = {}) {
        const { difficulty, page = 1, limit = 10 } = query;

        const filter = { isActive: true };
        if (difficulty) filter.difficulty = difficulty;

        const skip = (page - 1) * limit;

        const [plans, total] = await Promise.all([
            WorkoutPlan.find(filter)
                .populate('createdBy', 'name email')
                .skip(skip)
                .limit(parseInt(limit))
                .sort({ createdAt: -1 }),
            WorkoutPlan.countDocuments(filter)
        ]);

        return { plans, pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) } };
    }

    /**
     * Get workout plan by ID
     */
    async getWorkoutPlanById(id) {
        const plan = await WorkoutPlan.findById(id)
            .populate('createdBy', 'name email')
            .populate('assignedTo', 'name email');

        if (!plan) {
            throw { status: 404, message: 'Workout plan not found' };
        }
        return plan;
    }

    // ==================== DIET PLANS ====================

    /**
     * Create diet plan (Trainer/Admin)
     */
    async createDietPlan(planData, userId) {
        planData.createdBy = userId;
        const plan = await DietPlan.create(planData);
        return plan;
    }

    /**
     * Get all diet plans
     */
    async getDietPlans(query = {}) {
        const { goal, page = 1, limit = 10 } = query;

        const filter = { isActive: true };
        if (goal) filter.goal = goal;

        const skip = (page - 1) * limit;

        const [plans, total] = await Promise.all([
            DietPlan.find(filter)
                .populate('createdBy', 'name email')
                .skip(skip)
                .limit(parseInt(limit))
                .sort({ createdAt: -1 }),
            DietPlan.countDocuments(filter)
        ]);

        return { plans, pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) } };
    }

    /**
     * Get diet plan by ID
     */
    async getDietPlanById(id) {
        const plan = await DietPlan.findById(id)
            .populate('createdBy', 'name email')
            .populate('assignedTo', 'name email');

        if (!plan) {
            throw { status: 404, message: 'Diet plan not found' };
        }
        return plan;
    }

    // ==================== ASSIGN PLANS ====================

    /**
     * Assign plan to member
     */
    async assignPlan(planId, memberId, type) {
        const Model = type === 'workout' ? WorkoutPlan : DietPlan;

        // Verify member exists
        const member = await User.findOne({ _id: memberId, role: 'member' });
        if (!member) {
            throw { status: 404, message: 'Member not found' };
        }

        const plan = await Model.findByIdAndUpdate(
            planId,
            { $addToSet: { assignedTo: memberId } },
            { new: true }
        ).populate('assignedTo', 'name email');

        if (!plan) {
            throw { status: 404, message: `${type} plan not found` };
        }

        return plan;
    }

    /**
     * Get all plans assigned to a member
     */
    async getMemberPlans(memberId) {
        const [workoutPlans, dietPlans] = await Promise.all([
            WorkoutPlan.find({ assignedTo: memberId, isActive: true })
                .populate('createdBy', 'name'),
            DietPlan.find({ assignedTo: memberId, isActive: true })
                .populate('createdBy', 'name')
        ]);

        return { workoutPlans, dietPlans };
    }
}

module.exports = new PlanService();
