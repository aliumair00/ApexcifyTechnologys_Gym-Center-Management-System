const Class = require('../models/Class');
const User = require('../models/User');
const Attendance = require('../models/Attendance');

class ClassService {
    /**
     * Create a new class
     */
    async create(classData, userId) {
        // Verify instructor exists and is a trainer
        if (classData.instructor) {
            const trainer = await User.findOne({ _id: classData.instructor, role: 'trainer' });
            if (!trainer) {
                throw { status: 400, message: 'Invalid instructor' };
            }
        } else {
            classData.instructor = userId;
        }

        const newClass = await Class.create(classData);
        return await newClass.populate('instructor', 'name email');
    }

    /**
     * Get all classes
     */
    async getAll(query = {}) {
        const { category, dayOfWeek, page = 1, limit = 10 } = query;

        const filter = { isActive: true };
        if (category) filter.category = category;
        if (dayOfWeek) filter['schedule.dayOfWeek'] = dayOfWeek;
        if (query.instructor) filter.instructor = query.instructor;

        const skip = (page - 1) * limit;

        const [classes, total] = await Promise.all([
            Class.find(filter)
                .populate('instructor', 'name email')
                .skip(skip)
                .limit(parseInt(limit))
                .sort({ 'schedule.dayOfWeek': 1, 'schedule.startTime': 1 }),
            Class.countDocuments(filter)
        ]);

        return { classes, pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) } };
    }

    /**
     * Get class by ID
     */
    async getById(id) {
        const classItem = await Class.findById(id)
            .populate('instructor', 'name email phone')
            .populate('enrolledMembers', 'name email');

        if (!classItem) {
            throw { status: 404, message: 'Class not found' };
        }
        return classItem;
    }

    /**
     * Book a class (member)
     */
    async book(classId, memberId) {
        const classItem = await Class.findById(classId);

        if (!classItem) {
            throw { status: 404, message: 'Class not found' };
        }

        if (classItem.enrolledMembers.includes(memberId)) {
            throw { status: 400, message: 'Already enrolled in this class' };
        }

        if (classItem.enrolledMembers.length >= classItem.capacity) {
            throw { status: 400, message: 'Class is full' };
        }

        classItem.enrolledMembers.push(memberId);
        await classItem.save();

        return await classItem.populate('instructor', 'name email');
    }

    /**
     * Cancel booking
     */
    async cancelBooking(classId, memberId) {
        const classItem = await Class.findByIdAndUpdate(
            classId,
            { $pull: { enrolledMembers: memberId } },
            { new: true }
        ).populate('instructor', 'name email');

        if (!classItem) {
            throw { status: 404, message: 'Class not found' };
        }

        return classItem;
    }

    /**
     * Get class attendance
     */
    async getAttendance(classId) {
        const classItem = await Class.findById(classId);
        if (!classItem) {
            throw { status: 404, message: 'Class not found' };
        }

        const attendance = await Attendance.find({ class: classId })
            .populate('member', 'name email')
            .sort({ checkInTime: -1 });

        return { class: classItem.name, attendance };
    }
}

module.exports = new ClassService();
