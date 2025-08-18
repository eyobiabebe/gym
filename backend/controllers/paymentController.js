// controllers/paymentController.js
const { Payment } = require('../models');

// NOTE: Add stripe library and secret in env when you implement
// const Stripe = require('stripe');
// const stripe = new Stripe(process.env.STRIPE_SECRET);

exports.recordPayment = async (req, res) => {
  try {
    const { payerId, gymId, amount, currency = 'USD', method = 'manual', status = 'succeeded', metadata } = req.body;
    const p = await Payment.create({ payerId, gymId, amount, currency, method, status, metadata });
    res.status(201).json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// placeholder Stripe create intent
exports.createStripeIntent = async (req, res) => {
  res.status(501).json({ message: 'Install stripe and implement createStripeIntent' });
};

// handle webhook
exports.handleStripeWebhook = async (req, res) => {
  res.status(501).json({ message: 'Implement stripe webhook handling here' });
};
