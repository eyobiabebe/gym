
const bcrypt = require("bcrypt");
const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const User = sequelize.define("User", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    fullName: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('superadmin', 'gym_owner', 'trainer', 'member', 'staff'), defaultValue: "member" },
    phone: { type: DataTypes.STRING, allowNull: true },
    avatarUrl: { type: DataTypes.STRING, allowNull: true },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
    gymId: {  // Foreign key to Gym
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "gyms", // Table name for your Gym model
        key: "id"
      },
      onUpdate: "CASCADE",
      onDelete: "SET NULL"
    },
    passwordResetToken: {
  type: DataTypes.STRING,
  allowNull: true,
},
passwordResetExpires: {
  type: DataTypes.BIGINT,  // or DataTypes.DATE
  allowNull: true,
}
  }, {
    hooks: {
      beforeCreate: async (user) => {
        if (user.password) {
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      },
      beforeUpdate: async (user) => {
        if (user.changed("password")) {
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      },
    },
  });

  User.prototype.comparePassword = async function(password) {
    return bcrypt.compare(password, this.password);
  };

  return User;
};
