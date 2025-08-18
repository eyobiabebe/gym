// controllers/membershipPlanController.js
const { MembershipPlan, Gym } = require('../models');

exports.createPlan = async (req, res) => {
  try {
    const { gymId, name, description, price, billingCycle, benefits } = req.body;
    // only gym owner of gymId or superadmin
    const gym = await Gym.findByPk(gymId);
    if (!gym) return res.status(404).json({ message: 'Gym not found' });
    if (req.user.role !== 'superadmin' && req.user.id !== gym.ownerId) return res.status(403).json({ message: 'Not allowed' });

    const p = await MembershipPlan.create({ gymId, name, description, price, billingCycle, benefits });
    res.status(201).json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPlansForGym = async (req, res) => {
  try {
    const gymId = req.params.gymId;
    const plans = await MembershipPlan.findAll({ where: { gymId } });
    res.json(plans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updatePlan = async (req, res) => {
  try {
    const p = await MembershipPlan.findByPk(req.params.id);
    if (!p) return res.status(404).json({ message: 'Plan not found' });

    const gym = await Gym.findByPk(p.gymId);
    if (req.user.role !== 'superadmin' && req.user.id !== gym.ownerId) return res.status(403).json({ message: 'Not allowed' });

    Object.assign(p, req.body);
    await p.save();
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deletePlan = async (req, res) => {
  try {
    const p = await MembershipPlan.findByPk(req.params.id);
    if (!p) return res.status(404).json({ message: 'Plan not found' });
    const gym = await Gym.findByPk(p.gymId);
    if (req.user.role !== 'superadmin' && req.user.id !== gym.ownerId) return res.status(403).json({ message: 'Not allowed' });
    await p.destroy();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
