const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const UserMembership = sequelize.define("UserMembership", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    membershipId: { type: DataTypes.INTEGER, allowNull: false },
    startDate: { type: DataTypes.DATEONLY, allowNull: false, defaultValue: DataTypes.NOW },
  });

  return UserMembership;
};
