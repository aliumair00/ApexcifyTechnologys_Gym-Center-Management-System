const express = require('express');
const router = express.Router();
const planController = require('../controllers/plan.controller');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

router.use(verifyToken);

// Workout Plans
router.post('/workout', verifyRole('admin', 'trainer'), planController.createWorkoutPlan);
router.get('/workout', planController.getWorkoutPlans);
router.get('/workout/:id', planController.getWorkoutPlanById);

// Diet Plans
router.post('/diet', verifyRole('admin', 'trainer'), planController.createDietPlan);
router.get('/diet', planController.getDietPlans);
router.get('/diet/:id', planController.getDietPlanById);

// Assign Plan
router.put('/assign', verifyRole('admin', 'trainer'), planController.assignPlan);

// Get Member's Plans
router.get('/member/:id', planController.getMemberPlans);

module.exports = router;
