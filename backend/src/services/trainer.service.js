const User = require('../models/User');

class TrainerService {
    /**
     * Create a new trainer
     */
    async create(trainerData) {
        trainerData.role = 'trainer';

        const existingUser = await User.findOne({ email: trainerData.email });
        if (existingUser) {
            throw { status: 400, message: 'Email already registered' };
        }

        const trainer = await User.create(trainerData);

        return {
            id: trainer._id,
            name: trainer.name,
            email: trainer.email,
            role: trainer.role,
            phone: trainer.phone
        };
    }

    /**
     * Get all trainers
     */
    async getAll(query = {}) {
        const { search, page = 1, limit = 10, specialization, isActive } = query;

        const filter = { role: 'trainer' };
        if (specialization) filter.specialization = specialization;
        if (isActive !== undefined && isActive !== '') filter.isActive = isActive === 'true';

        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (page - 1) * limit;

        const [trainers, total] = await Promise.all([
            User.find(filter)
                .select('name email phone avatar createdAt specialization availability bio isActive')
                .skip(skip)
                .limit(parseInt(limit))
                .sort({ createdAt: -1 }),
            User.countDocuments(filter)
        ]);

        return {
            trainers,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limit),
                limit: parseInt(limit)
            }
        };
    }

    /**
     * Get trainer by ID
     */
    async getById(id) {
        const trainer = await User.findOne({ _id: id, role: 'trainer' })
            .select('name email phone avatar createdAt specialization availability bio isActive');

        if (!trainer) {
            throw { status: 404, message: 'Trainer not found' };
        }

        return trainer;
    }

    /**
     * Get members assigned to a trainer
     */
    async getMembers(trainerId) {
        // Verify trainer exists
        const trainer = await User.findOne({ _id: trainerId, role: 'trainer' });
        if (!trainer) {
            throw { status: 404, message: 'Trainer not found' };
        }

        const members = await User.find({
            assignedTrainer: trainerId,
            role: 'member',
            isActive: true
        }).select('name email phone avatar createdAt');

        return {
            trainer: {
                id: trainer._id,
                name: trainer.name,
                email: trainer.email
            },
            members,
            totalMembers: members.length
        };
    }
}

module.exports = new TrainerService();
