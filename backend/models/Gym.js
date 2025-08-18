// models/gym.js
const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Gym = sequelize.define('Gym', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    ownerId: { type: DataTypes.INTEGER, allowNull: false }, // FK -> User (gym_owner)
    name: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING, allowNull: true },
    city: { type: DataTypes.STRING, allowNull: true },
    country: { type: DataTypes.STRING, allowNull: true },
    timezone: { type: DataTypes.STRING, allowNull: true },
    currency: { type: DataTypes.STRING, allowNull: true, defaultValue: 'USD' },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true }
  }, {
    tableName: 'gyms',
    timestamps: true
  });

  return Gym;
};
