// controllers/classController.js
const { Class, Gym, User, Booking, Attendance } = require('../models');

exports.createClass = async (req, res) => {
  try {
    const { gymId, title, description, trainerId, capacity, startAt, endAt, recurrence } = req.body;

    // Check if the gym exists
    const gym = await Gym.findByPk(gymId);
    if (!gym) return res.status(404).json({ message: 'Gym not found' });

    // Check permission: only superadmin or gym owner can create
    if (req.user.role !== 'superadmin' && req.user.id !== gym.ownerId) {
      return res.status(403).json({ message: 'Not allowed' });
    }

    // If a trainerId is provided, verify it's a valid trainer
    if (trainerId) {
      const trainer = await User.findByPk(trainerId);
      if (!trainer || trainer.role !== 'trainer') {
        return res.status(400).json({ message: 'trainerId must belong to a user with role "trainer"' });
      }
    }

    // Create the class
    const c = await Class.create({ gymId, title, description, trainerId, capacity, startAt, endAt, recurrence });
    res.status(201).json(c);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getClassesForGym = async (req, res) => {
  try {
    const gymId = req.params.gymId;
    const classes = await Class.findAll({ where: { gymId } });
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateClass = async (req, res) => {
  try {
    const c = await Class.findByPk(req.params.id);
    if (!c) return res.status(404).json({ message: 'Not found' });
    const gym = await Gym.findByPk(c.gymId);
    if (req.user.role !== 'superadmin' && req.user.id !== gym.ownerId && req.user.role !== 'trainer') return res.status(403).json({ message: 'Not allowed' });
    Object.assign(c, req.body);
    await c.save();
    res.json(c);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteClass = async (req, res) => {
  try {
    const c = await Class.findByPk(req.params.id);
    if (!c) return res.status(404).json({ message: 'Not found' });
    const gym = await Gym.findByPk(c.gymId);
    if (req.user.role !== 'superadmin' && req.user.id !== gym.ownerId) return res.status(403).json({ message: 'Not allowed' });
    await c.destroy();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
