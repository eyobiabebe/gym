// controllers/bookingController.js
const { Booking, Class } = require('../models');

exports.bookClass = async (req, res) => {
  try {
    const memberId = req.user.id;
    const { classId } = req.body;
    const c = await Class.findByPk(classId);
    if (!c) return res.status(404).json({ message: 'Class not found' });

    // check capacity
    const count = await Booking.count({ where: { classId, status: 'booked' } });
    if (count >= c.capacity) return res.status(400).json({ message: 'Class full' });

    const exists = await Booking.findOne({ where: { classId, memberId, status: 'booked' } });
    if (exists) return res.status(400).json({ message: 'Already booked' });

    const b = await Booking.create({ classId, memberId });
    res.status(201).json(b);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Not found' });
    if (booking.memberId !== req.user.id && req.user.role !== 'superadmin') return res.status(403).json({ message: 'Not allowed' });
    booking.status = 'cancelled';
    await booking.save();
    res.json({ message: 'Cancelled', booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBookingsForMember = async (req, res) => {
  try {
    const memberId = req.params.memberId || req.user.id;
    const rows = await Booking.findAll({ where: { memberId } });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
