const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Membership = sequelize.define("Membership", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    type: { type: DataTypes.STRING, allowNull: false }, // e.g., monthly, annual
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    durationInMonths: { type: DataTypes.INTEGER, allowNull: false }, // how many months
    description: { type: DataTypes.TEXT, allowNull: true },
  });

  return Membership;
};
