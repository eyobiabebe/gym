// models/payment.js
const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Payment = sequelize.define('Payment', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    payerId: { type: DataTypes.INTEGER, allowNull: false }, // user who paid (member or gym owner for SaaS)
    gymId: { type: DataTypes.INTEGER, allowNull: true }, // optional, for member payments relating to a gym
    amount: { type: DataTypes.DECIMAL(10,2), allowNull: false },
    currency: { type: DataTypes.STRING, allowNull: false, defaultValue: 'USD' },
    method: { type: DataTypes.STRING, allowNull: true }, // Stripe, PayPal, card-xx
    status: { type: DataTypes.ENUM('pending','succeeded','failed','refunded'), defaultValue: 'pending' },
    metadata: { type: DataTypes.JSONB, allowNull: true },
    createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
  }, {
    tableName: 'payments',
    timestamps: false
  });

  return Payment;
};
