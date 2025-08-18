const express = require('express');
const router = express.Router();
const equipmentController = require('../controllers/equipmentController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Create equipment (superadmin or gym_owner)
router.post('/create-equipment', authMiddleware, roleMiddleware('superadmin','gym_owner'), equipmentController.createEquipment);

// Get all equipment for a gym (superadmin, gym_owner, staff)
router.get('/gym/:gymId', authMiddleware, roleMiddleware('superadmin','gym_owner','staff'), equipmentController.getEquipmentForGym);

// Update equipment
router.put('/:id', authMiddleware, roleMiddleware('superadmin','gym_owner'), equipmentController.updateEquipment);

// Delete equipment
router.delete('/:id', authMiddleware, roleMiddleware('superadmin','gym_owner'), equipmentController.deleteEquipment);

module.exports = router;
