const { BookingModel, UserModel, ClassModel } = require("../models");

exports.bookClass = async (req, res) => {
  const { classId } = req.body;
  const userId = req.user.id;

  try {
    // Check if class exists
    const gymClass = await ClassModel.findByPk(classId);
    if (!gymClass) return res.status(404).json({ message: "Class not found" });

    // Check capacity (simple count of bookings)
    const bookingsCount = await BookingModel.count({
      where: { classId, status: "booked" },
    });
    if (bookingsCount >= gymClass.capacity) {
      return res.status(400).json({ message: "Class is full" });
    }

    // Check if user already booked
    const existingBooking = await BookingModel.findOne({
      where: { classId, userId, status: "booked" },
    });
    if (existingBooking) {
      return res.status(400).json({ message: "You already booked this class" });
    }

    const booking = await BookingModel.create({ classId, userId, status: "booked" });

    res.status(201).json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getUserBookings = async (req, res) => {
  const userId = req.user.id;

  try {
    const bookings = await BookingModel.findAll({
      where: { userId },
      include: { model: ClassModel },
    });

    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.cancelBooking = async (req, res) => {
  const bookingId = req.params.id;
  const userId = req.user.id;

  try {
    const booking = await BookingModel.findOne({ where: { id: bookingId, userId } });
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    booking.status = "cancelled";
    await booking.save();

    res.json({ message: "Booking cancelled" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


// Admin: Get bookings by user ID
exports.getBookingsByUserId = async (req, res) => {
  const userId = req.params.userId;

  try {
    // Check if user exists
    const user = await UserModel.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Get all bookings for that user
    const bookings = await BookingModel.findAll({
      where: { userId },
      include: {
        model: ClassModel,
      },
    });

    res.status(200).json({
      user: {
        id: user.id,
        name: user.fullName,
        email: user.email,
      },
      bookings,
    });
  } catch (error) {
    console.error("Admin get bookings error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: Get all bookings (any user)
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await BookingModel.findAll({
      include: [
        {
          model: UserModel,
          attributes: ["id", "fullName", "email"],
        },
        {
          model: ClassModel,
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json(bookings);
  } catch (error) {
    console.error("Admin get all bookings error:", error);
    res.status(500).json({ message: "Server error" });
  }
};