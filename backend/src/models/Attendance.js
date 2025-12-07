const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    member: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    checkInTime: {
        type: Date,
        default: Date.now
    },
    checkOutTime: {
        type: Date,
        default: null
    },
    method: {
        type: String,
        enum: ['qr_code', 'manual', 'card'],
        default: 'qr_code'
    },
    class: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Class',
        default: null
    },
    notes: String
}, {
    timestamps: true
});

// Index for efficient queries
attendanceSchema.index({ member: 1, checkInTime: -1 });

module.exports = mongoose.model('Attendance', attendanceSchema);
