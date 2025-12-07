const QRCode = require('qrcode');
const Attendance = require('../models/Attendance');
const User = require('../models/User');

class AttendanceService {
    /**
     * Generate QR code for member
     */
    async generateQR(memberId) {
        const member = await User.findOne({ _id: memberId, role: 'member' });
        if (!member) {
            throw { status: 404, message: 'Member not found' };
        }

        // Create QR data
        const qrData = JSON.stringify({
            memberId: member._id,
            email: member.email,
            name: member.name,
            timestamp: Date.now()
        });

        // Generate QR code as data URL
        const qrCode = await QRCode.toDataURL(qrData, {
            width: 300,
            margin: 2,
            color: { dark: '#46f20d', light: '#121212' }
        });

        return {
            memberId: member._id,
            memberName: member.name,
            qrCode
        };
    }

    /**
     * Mark attendance (check-in)
     */
    async markAttendance(memberId, classId = null, method = 'qr_code') {
        const member = await User.findOne({ _id: memberId, role: 'member' });
        if (!member) {
            throw { status: 404, message: 'Member not found' };
        }

        // Check if already checked in today without checkout
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const existingAttendance = await Attendance.findOne({
            member: memberId,
            checkInTime: { $gte: today },
            checkOutTime: null
        });

        if (existingAttendance) {
            // Check out instead
            existingAttendance.checkOutTime = new Date();
            await existingAttendance.save();
            return { action: 'checkout', attendance: existingAttendance };
        }

        // Create new check-in
        const attendance = await Attendance.create({
            member: memberId,
            class: classId,
            method
        });

        return { action: 'checkin', attendance };
    }

    /**
     * Get attendance history for a member
     */
    async getHistory(memberId, query = {}) {
        const { startDate, endDate, page = 1, limit = 20 } = query;

        const filter = { member: memberId };

        if (startDate || endDate) {
            filter.checkInTime = {};
            if (startDate) filter.checkInTime.$gte = new Date(startDate);
            if (endDate) filter.checkInTime.$lte = new Date(endDate);
        }

        const skip = (page - 1) * limit;

        const [records, total] = await Promise.all([
            Attendance.find(filter)
                .populate('class', 'name category')
                .skip(skip)
                .limit(parseInt(limit))
                .sort({ checkInTime: -1 }),
            Attendance.countDocuments(filter)
        ]);

        return {
            records,
            pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) }
        };
    }

    /**
     * Get today's attendance (for admin dashboard)
     */
    async getTodayAttendance() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const records = await Attendance.find({
            checkInTime: { $gte: today }
        })
            .populate('member', 'name email')
            .populate('class', 'name')
            .sort({ checkInTime: -1 });

        return {
            date: today,
            totalCheckIns: records.length,
            records
        };
    }
}

module.exports = new AttendanceService();
