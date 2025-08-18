// models/booking.js
const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Booking = sequelize.define('Booking', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    classId: { type: DataTypes.INTEGER, allowNull: false }, // FK -> Class
    memberId: { type: DataTypes.INTEGER, allowNull: false }, // FK -> User (member)
    status: { type: DataTypes.ENUM('booked','cancelled','attended','no-show'), defaultValue: 'booked' },
    createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
  }, {
    tableName: 'bookings',
    timestamps: false
  });

  return Booking;
};
