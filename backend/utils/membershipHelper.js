// utils/membershipHelper.js (or inside your controller file)

function calculateRemainingDays(user) {
  if (!user.updatedAt || !user.Membership) return 0;

  const startDate = new Date(user.updatedAt);
  const durationInMonths = user.Membership.durationInMonths;

  const expiryDate = new Date(startDate);
  expiryDate.setMonth(expiryDate.getMonth() + durationInMonths);

  const now = new Date();
  const diffMs = expiryDate - now;

  const remainingDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return remainingDays > 0 ? remainingDays : 0;
}

module.exports = { calculateRemainingDays };
