// routes/paymentRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/paymentController');

router.post('/record', auth, ctrl.recordPayment);
router.post('/stripe-intent', auth, ctrl.createStripeIntent);
router.post('/stripe-webhook', express.raw({ type: 'application/json' }), ctrl.handleStripeWebhook);

module.exports = router;
