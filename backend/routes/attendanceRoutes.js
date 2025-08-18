// routes/attendanceRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const ctrl = require('../controllers/attendanceController');

router.post('/mark-member', auth, role('trainer'),ctrl.markAttendance);
router.get('/member/:memberId', auth, ctrl.getAttendanceForMember);
router.get('/', auth, ctrl.getmyAttandance);

module.exports = router;
