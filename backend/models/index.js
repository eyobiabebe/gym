// models/index.js
const { sequelize } = require('../config/db');


// import model factories
const User = require('./User')(sequelize);
const Gym = require('./Gym')(sequelize);
const MembershipPlan = require('./MembershipPlan')(sequelize);
const Membership = require('./Membership')(sequelize);
const Class = require('./class')(sequelize);
const Booking = require('./booking')(sequelize);
const Payment = require('./payment')(sequelize);
const Equipment = require('./equipment')(sequelize);
const Attendance = require('./attendance')(sequelize);
const Notification = require('./notification')(sequelize);

// Associations

// User (gym owner) -> Gym (one-to-many)
User.hasMany(Gym, { as: 'ownedGyms', foreignKey: 'ownerId' });
Gym.belongsTo(User, { as: 'owner', foreignKey: 'ownerId' });

// Gym -> MembershipPlan
Gym.hasMany(MembershipPlan, { as: 'plans', foreignKey: 'gymId' });
MembershipPlan.belongsTo(Gym, { as: 'gym', foreignKey: 'gymId' });

// MembershipPlan -> Membership (subscription)
MembershipPlan.hasMany(Membership, { as: 'memberships', foreignKey: 'planId' });
Membership.belongsTo(MembershipPlan, { as: 'plan', foreignKey: 'planId' });

// User (member) -> Membership
User.hasMany(Membership, { as: 'memberships', foreignKey: 'memberId' });
Membership.belongsTo(User, { as: 'member', foreignKey: 'memberId' });

// Gym -> Class
Gym.hasMany(Class, { as: 'classes', foreignKey: 'gymId' });
Class.belongsTo(Gym, { as: 'gym', foreignKey: 'gymId' });

// User (trainer) -> Class
User.hasMany(Class, { as: 'teachingClasses', foreignKey: 'trainerId' });
Class.belongsTo(User, { as: 'trainer', foreignKey: 'trainerId' });

// Class -> Booking
Class.hasMany(Booking, { as: 'bookings', foreignKey: 'classId' });
Booking.belongsTo(Class, { as: 'class', foreignKey: 'classId' });

// User (member) -> Booking
User.hasMany(Booking, { as: 'bookings', foreignKey: 'memberId' });
Booking.belongsTo(User, { as: 'member', foreignKey: 'memberId' });

// Payments
User.hasMany(Payment, { as: 'payments', foreignKey: 'payerId' });
Payment.belongsTo(User, { as: 'payer', foreignKey: 'payerId' });
Gym.hasMany(Payment, { as: 'gymPayments', foreignKey: 'gymId' });
Payment.belongsTo(Gym, { as: 'gym', foreignKey: 'gymId' });

// Equipment -> Gym
Gym.hasMany(Equipment, { as: 'equipment', foreignKey: 'gymId' });
Equipment.belongsTo(Gym, { as: 'gym', foreignKey: 'gymId' });

// Attendance
User.hasMany(Attendance, { as: 'attendanceRecords', foreignKey: 'memberId' });
Attendance.belongsTo(User, { as: 'member', foreignKey: 'memberId' });
Class.hasMany(Attendance, { as: 'attendance', foreignKey: 'classId' });
Attendance.belongsTo(Class, { as: 'class', foreignKey: 'classId' });

// Notifications
User.hasMany(Notification, { as: 'notifications', foreignKey: 'userId' });
Notification.belongsTo(User, { as: 'user', foreignKey: 'userId' });

// Export
module.exports = {
  sequelize,
  User,
  Gym,
  MembershipPlan,
  Membership,
  Class,
  Booking,
  Payment,
  Equipment,
  Attendance,
  Notification
};
