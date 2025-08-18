// models/class.js
const { DataTypes } = require("sequelize");
module.exports = (sequelize) => {
  const Class = sequelize.define('Class', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    gymId: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    trainerId: { type: DataTypes.INTEGER, allowNull: true }, // FK -> User (trainer)
    capacity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 15 },
    startAt: { type: DataTypes.DATE, allowNull: false },
    endAt: { type: DataTypes.DATE, allowNull: false },
    recurrence: { type: DataTypes.STRING, allowNull: true } // e.g. cron-like rule or rrule
  }, {
    tableName: 'classes',
    timestamps: true
  });

  return Class;
};
