// routes/notificationRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/notificationController');

router.post('/', auth, ctrl.createNotification);
router.get('/me', auth, ctrl.getNotifications);

module.exports = router;
