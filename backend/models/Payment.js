const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Payment = sequelize.define("Payment", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    paymentDate: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    method: { type: DataTypes.STRING, allowNull: false }, // e.g. stripe, paypal
    status: { type: DataTypes.ENUM("pending", "completed", "failed"), defaultValue: "pending" },
  });

  return Payment;
};
