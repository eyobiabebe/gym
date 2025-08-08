const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Equipment = sequelize.define("Equipment", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.ENUM("available", "maintenance", "out_of_order"), defaultValue: "available" },
    lastMaintenance: { type: DataTypes.DATE, allowNull: true },
  });

  return Equipment;
};
