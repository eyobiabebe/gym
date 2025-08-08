// routes/paymentRoutes.js

const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/paymentController");
const authMiddleware = require("../middleware/authMiddleware");

// Create a new payment (Authenticated users)
router.post("/", authMiddleware, paymentController.createPayment);

// Get all payments made by the logged-in user
router.get("/", authMiddleware, paymentController.getUserPayments);

module.exports = router;
