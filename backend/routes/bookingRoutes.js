// routes/bookingRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/bookingController');

router.post('/book-class', auth, ctrl.bookClass);
router.post('/:id/cancel', auth, ctrl.cancelBooking);
router.get('/member/:memberId', auth, ctrl.getBookingsForMember);

module.exports = router;
