const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Class = sequelize.define("Class", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    schedule: { type: DataTypes.DATE, allowNull: false }, // start time of class
    durationMinutes: { type: DataTypes.INTEGER, allowNull: false },
    capacity: { type: DataTypes.INTEGER, defaultValue: 20 },
  });

  return Class;
};
