const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema({
    name: { type: String, required: true }, // e.g., "Grilled Chicken Salad"
    type: {
        type: String,
        enum: ['breakfast', 'lunch', 'dinner', 'snack'],
        required: true
    },
    calories: { type: Number, required: true },
    protein: { type: Number }, // in grams
    carbs: { type: Number },
    fats: { type: Number },
    ingredients: [String],
    instructions: String
});

const dietDaySchema = new mongoose.Schema({
    day: {
        type: String,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        required: true
    },
    totalCalories: { type: Number, default: 0 },
    meals: [mealSchema]
});

const dietPlanSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Plan name is required'],
        trim: true
    },
    description: String,
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    assignedTo: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    goal: {
        type: String,
        enum: ['weight_loss', 'muscle_gain', 'maintenance', 'general_health'],
        default: 'general_health'
    },
    dailyCalorieTarget: {
        type: Number,
        default: 2000
    },
    duration: {
        type: Number, // in weeks
        default: 4
    },
    dietDays: [dietDaySchema],
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('DietPlan', dietPlanSchema);
