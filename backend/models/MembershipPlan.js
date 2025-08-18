// models/membershipPlan.js
const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const MembershipPlan = sequelize.define('MembershipPlan', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    gymId: { type: DataTypes.INTEGER, allowNull: false }, // FK -> Gym
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    price: { type: DataTypes.DECIMAL(10,2), allowNull: false },
    billingCycle: { type: DataTypes.ENUM('monthly','yearly','one-time'), allowNull: false },
    benefits: { type: DataTypes.JSONB, allowNull: true } // array/object of perks
  }, {
    tableName: 'membership_plans',
    timestamps: true
  });

  return MembershipPlan;
};
