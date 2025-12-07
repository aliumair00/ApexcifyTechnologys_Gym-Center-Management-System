const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Class name is required'],
        trim: true
    },
    description: String,
    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    schedule: {
        dayOfWeek: {
            type: String,
            enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            required: true
        },
        startTime: {
            type: String, // e.g., "09:00"
            required: true
        },
        endTime: {
            type: String,
            required: true
        }
    },
    capacity: {
        type: Number,
        required: true,
        min: 1
    },
    enrolledMembers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    category: {
        type: String,
        enum: ['yoga', 'cardio', 'strength', 'hiit', 'spinning', 'pilates', 'martial_arts', 'dance', 'other'],
        default: 'other'
    },
    location: {
        type: String,
        default: 'Main Studio'
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Virtual for available spots
classSchema.virtual('availableSpots').get(function () {
    return this.capacity - this.enrolledMembers.length;
});

// Ensure virtuals are included in JSON
classSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Class', classSchema);
