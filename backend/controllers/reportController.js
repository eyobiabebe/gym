const { UserModel, PaymentModel, BookingModel, ClassModel } = require("../models");
const { sequelize } = require("../config/db");
const { QueryTypes } = require("sequelize");

exports.membershipGrowth = async (req, res) => {
  try {
    // Example: count users by month
    const data = await sequelize.query(
      `SELECT DATE_TRUNC('month', "createdAt") AS month, COUNT(*) AS count
       FROM "Users"
       GROUP BY month
       ORDER BY month`,
      { type: QueryTypes.SELECT }
    );

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.revenueReport = async (req, res) => {
  try {
    // Sum payments by month
    const data = await sequelize.query(
      `SELECT DATE_TRUNC('month', "paymentDate") AS month, SUM(amount) AS total
       FROM "Payments"
       WHERE status = 'completed'
       GROUP BY month
       ORDER BY month`,
      { type: QueryTypes.SELECT }
    );

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
