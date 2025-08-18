// routes/membershipPlanRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const ctrl = require('../controllers/membershipPlanController');

router.post('/create-membership-plan', auth, role('superadmin','gym_owner'), ctrl.createPlan);
router.get('/gym/:gymId', auth, ctrl.getPlansForGym);
router.put('/:id', auth, role('superadmin','gym_owner'), ctrl.updatePlan);
router.delete('/:id', auth, role('superadmin','gym_owner'), ctrl.deletePlan);

module.exports = router;
