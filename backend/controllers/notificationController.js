// controllers/notificationController.js
const { Notification } = require('../models');

exports.createNotification = async (req, res) => {
  try {
    const { userId, title, body } = req.body;
    const n = await Notification.create({ userId, title, body });
    res.status(201).json(n);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getNotifications = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id;
    const list = await Notification.findAll({ where: { userId } });
    res.json(list);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
