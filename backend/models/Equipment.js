// models/equipment.js
const { DataTypes } = require("sequelize");
module.exports = (sequelize) => {
  const Equipment = sequelize.define('Equipment', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    gymId: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    serial: { type: DataTypes.STRING, allowNull: true },
    status: { type: DataTypes.ENUM('working','maintenance','broken'), defaultValue: 'working' },
    lastMaintenanceAt: { type: DataTypes.DATE, allowNull: true }
  }, {
    tableName: 'equipment',
    timestamps: true
  });

  return Equipment;
};
