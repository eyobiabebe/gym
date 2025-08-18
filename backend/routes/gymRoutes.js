// routes/gymRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const ctrl = require('../controllers/gymController');

router.post('/', authMiddleware, roleMiddleware('gym_owner','superadmin'), ctrl.createGym);
router.get('/:id', authMiddleware, ctrl.getGym);
router.get('/owner/:ownerId', authMiddleware, ctrl.getGymsForOwner);
router.put('/:id', authMiddleware, ctrl.updateGym);
router.delete('/:id', authMiddleware, roleMiddleware('superadmin','gym_owner'), ctrl.deleteGym);

module.exports = router;
