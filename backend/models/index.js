const { sequelize } = require("../config/db");

const UserModel = require("./User")(sequelize);
const MembershipModel = require("./Membership")(sequelize);
const ClassModel = require("./Class")(sequelize);
const BookingModel = require("./Booking")(sequelize);
const PaymentModel = require("./Payment")(sequelize);
const StaffModel = require("./Staff")(sequelize);
const EquipmentModel = require("./Equipment")(sequelize);
const UserMembership = require("./UserMembership")(sequelize); // 👈 NEW

// User-Membership relationship via UserMembership
UserModel.hasOne(UserMembership, { foreignKey: "userId" });
UserMembership.belongsTo(UserModel, { foreignKey: "userId" });

MembershipModel.hasMany(UserMembership, { foreignKey: "membershipId" });
UserMembership.belongsTo(MembershipModel, { foreignKey: "membershipId" });

// Trainer - Class
UserModel.hasMany(ClassModel, { foreignKey: "trainerId" });
ClassModel.belongsTo(UserModel, { foreignKey: "trainerId" });

// Booking - User - Class
UserModel.hasMany(BookingModel, { foreignKey: "userId" });
BookingModel.belongsTo(UserModel, { foreignKey: "userId" });

ClassModel.hasMany(BookingModel, { foreignKey: "classId" });
BookingModel.belongsTo(ClassModel, { foreignKey: "classId" });

// Payment - User
UserModel.hasMany(PaymentModel, { foreignKey: "userId" });
PaymentModel.belongsTo(UserModel, { foreignKey: "userId" });

// Export all
module.exports = {
  UserModel,
  MembershipModel,
  ClassModel,
  BookingModel,
  PaymentModel,
  StaffModel,
  EquipmentModel,
  UserMembership, // 👈 ADD THIS
  sequelize,
};
