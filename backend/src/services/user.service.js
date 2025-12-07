const User = require('../models/User');

class UserService {
    /**
     * Get all users (with filtering)
     */
    async getAll(query = {}) {
        const { role, search, page = 1, limit = 10 } = query;

        const filter = {};
        if (role) filter.role = role;
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (page - 1) * limit;

        const [users, total] = await Promise.all([
            User.find(filter)
                .select('-__v')
                .populate('assignedTrainer', 'name email')
                .skip(skip)
                .limit(parseInt(limit))
                .sort({ createdAt: -1 }),
            User.countDocuments(filter)
        ]);

        return {
            users,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limit),
                limit: parseInt(limit)
            }
        };
    }

    /**
     * Get user by ID
     */
    async getById(id) {
        const user = await User.findById(id)
            .select('-__v')
            .populate('assignedTrainer', 'name email phone');

        if (!user) {
            throw { status: 404, message: 'User not found' };
        }

        return user;
    }

    /**
     * Update user
     */
    async update(id, updateData) {
        // Remove sensitive fields
        delete updateData.password;
        delete updateData.role;

        const user = await User.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true, runValidators: true }
        ).select('-__v');

        if (!user) {
            throw { status: 404, message: 'User not found' };
        }

        return user;
    }

    /**
     * Delete user
     */
    async delete(id) {
        const user = await User.findByIdAndDelete(id);

        if (!user) {
            throw { status: 404, message: 'User not found' };
        }

        return { message: 'User deleted successfully' };
    }

    /**
     * Create member (Admin only)
     */
    async createMember(memberData) {
        memberData.role = 'member';

        const existingUser = await User.findOne({ email: memberData.email });
        if (existingUser) {
            throw { status: 400, message: 'Email already registered' };
        }

        const member = await User.create(memberData);

        return {
            id: member._id,
            name: member.name,
            email: member.email,
            role: member.role,
            phone: member.phone
        };
    }

    /**
     * Assign trainer to member
     */
    async assignTrainer(memberId, trainerId) {
        // Verify trainer exists and is actually a trainer
        const trainer = await User.findOne({ _id: trainerId, role: 'trainer' });
        if (!trainer) {
            throw { status: 404, message: 'Trainer not found' };
        }

        const member = await User.findOneAndUpdate(
            { _id: memberId, role: 'member' },
            { assignedTrainer: trainerId },
            { new: true }
        ).populate('assignedTrainer', 'name email phone');

        if (!member) {
            throw { status: 404, message: 'Member not found' };
        }

        return member;
    }

    /**
     * Get current user profile
     */
    async getProfile(userId) {
        return await this.getById(userId);
    }

    /**
     * Update current user profile
     */
    async updateProfile(userId, updateData) {
        return await this.update(userId, updateData);
    }

    /**
     * Create user (Admin only, generic)
     */
    async createUser(userData) {
        const existingUser = await User.findOne({ email: userData.email });
        if (existingUser) {
            throw { status: 400, message: 'Email already registered' };
        }

        // Ensure role is valid (simple validation, can be expanded)
        const validRoles = ['member', 'trainer', 'admin', 'front desk'];
        if (userData.role && !validRoles.includes(userData.role.toLowerCase())) {
            throw { status: 400, message: 'Invalid role' };
        }

        const user = await User.create(userData);

        return {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            phone: user.phone,
            isActive: user.isActive
        };
    }
}

module.exports = new UserService();
