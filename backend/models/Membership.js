// models/membership.js
const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Membership = sequelize.define('Membership', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    memberId: { type: DataTypes.INTEGER, allowNull: false }, // FK -> User (role=member)
    planId: { type: DataTypes.INTEGER, allowNull: false },   // FK -> MembershipPlan
    startDate: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    endDate: { type: DataTypes.DATE, allowNull: true },
    status: { type: DataTypes.ENUM('active','cancelled','expired'), defaultValue: 'active' },
    autoRenew: { type: DataTypes.BOOLEAN, defaultValue: true }
  }, {
    tableName: 'memberships',
    timestamps: true
  });

  return Membership;
};
