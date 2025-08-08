const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");
const authMiddleware= require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// @route   POST /api/bookings
// @desc    Book a class
// @access  Private
router.post("/", authMiddleware, bookingController.bookClass);

// @route   GET /api/bookings
// @desc    Get all bookings for the logged-in user
// @access  Private
router.get("/", authMiddleware, bookingController.getUserBookings);
// @route   DELETE /api/bookings/:id
// @desc    Cancel a booking
// @access  Private
router.delete("/:id", authMiddleware, bookingController.cancelBooking);

router.get(
  "/user/:userId",
  authMiddleware,
  roleMiddleware("admin"), // Ensure you have this middleware
  bookingController.getBookingsByUserId
);

router.get("/all", authMiddleware, roleMiddleware("admin"), bookingController.getAllBookings);

module.exports = router;
