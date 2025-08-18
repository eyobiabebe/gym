// routes/classRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const ctrl = require('../controllers/classController');

router.post('/create-class', auth, role('gym_owner','superadmin'), ctrl.createClass);
router.get('/gym/:gymId', auth, ctrl.getClassesForGym);
router.put('/:id', auth, ctrl.updateClass);
router.delete('/:id', auth, role('gym_owner','superadmin'), ctrl.deleteClass);

module.exports = router;
