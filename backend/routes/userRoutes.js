const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get('/get-trainers', authMiddleware, roleMiddleware('superadmin','gym_owner'), userController.getTrainers);
router.get('/', authMiddleware, roleMiddleware(['superadmin']), userController.getAllUsers);
router.get('/:id', authMiddleware, roleMiddleware(['superadmin','gym_owner','trainer','staff']), userController.getUserById);
router.put('/:id', authMiddleware, roleMiddleware(['superadmin','gym_owner','trainer','staff','member']), userController.updateUser);
router.post('/create-gym-owner', authMiddleware, roleMiddleware('superadmin'), userController.createGymOwner);
router.post('/create-gym-trainer', authMiddleware, roleMiddleware('superadmin','gym_owner'), userController.createTrainers);


module.exports = router;
