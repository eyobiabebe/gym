const { PaymentModel, UserModel } = require("../models");

exports.createPayment = async (req, res) => {
  const { amount, method, status } = req.body;
  const userId = req.user.id;

  try {
    const payment = await PaymentModel.create({ amount, method, status, userId });
    res.status(201).json(payment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getUserPayments = async (req, res) => {
  const userId = req.user.id;

  try {
    const payments = await PaymentModel.findAll({ where: { userId } });
    res.json(payments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
