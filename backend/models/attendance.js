// models/attendance.js
const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Attendance = sequelize.define('Attendance', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    classId: { type: DataTypes.INTEGER, allowNull: true },
    memberId: { type: DataTypes.INTEGER, allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false, defaultValue: DataTypes.NOW },
    status: { type: DataTypes.ENUM('present','absent','late'), defaultValue: 'present' }
  }, {
    tableName: 'attendance',
    timestamps: true
  });

  return Attendance;
};
