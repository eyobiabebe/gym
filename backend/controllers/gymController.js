// controllers/gymController.js
const { Gym, User } = require('../models');

exports.createGym = async (req, res) => {
  try {
    // only gym_owner can create gyms for themselves, or superadmin can create for any owner
    const { name, address, city, country, timezone, currency, ownerId } = req.body;
    let owner = ownerId || req.user.id;

    // if caller is gym_owner and ownerId provided must match them
    if (req.user.role === 'gym_owner' && owner !== req.user.id) return res.status(403).json({ message: 'Cannot create gym for another owner' });

    // verify owner exists and is gym_owner
    const ownerUser = await User.findByPk(owner);
    if (!ownerUser) return res.status(400).json({ message: 'Owner not found' });

    const gym = await Gym.create({ ownerId: owner, name, address, city, country, timezone, currency });
    res.status(201).json(gym);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateGym = async (req, res) => {
  try {
    const gym = await Gym.findByPk(req.params.id);
    if (!gym) return res.status(404).json({ message: 'Gym not found' });

    // only owner or superadmin can update
    if (req.user.role !== 'superadmin' && req.user.id !== gym.ownerId) return res.status(403).json({ message: 'Not allowed' });

    const allowed = ['name','address','city','country','timezone','currency','isActive'];
    for (let k of allowed) if (req.body[k] !== undefined) gym[k] = req.body[k];
    await gym.save();
    res.json(gym);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getGym = async (req, res) => {
  try {
    const gym = await Gym.findByPk(req.params.id);
    if (!gym) return res.status(404).json({ message: 'Gym not found' });
    res.json(gym);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getGymsForOwner = async (req, res) => {
  try {
    const ownerId = req.params.ownerId || req.user.id;
    const gyms = await Gym.findAll({ where: { ownerId } });
    res.json(gyms);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteGym = async (req, res) => {
  try {
    const gym = await Gym.findByPk(req.params.id);
    if (!gym) return res.status(404).json({ message: 'Gym not found' });
    if (req.user.role !== 'superadmin' && req.user.id !== gym.ownerId) return res.status(403).json({ message: 'Not allowed' });
    await gym.destroy();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
