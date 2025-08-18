// routes/membershipRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/membershipController');

router.post('/subscribe', auth, ctrl.subscribe);
router.get('/me', auth, ctrl.getMyMemberships);
router.post('/:id/cancel', auth, ctrl.cancelMembership);

module.exports = router;
