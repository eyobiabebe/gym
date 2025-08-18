// controllers/membershipController.js
const { Membership, MembershipPlan } = require('../models');

exports.subscribe = async (req, res) => {
  try {
    // member subscribes to plan
    const memberId = req.user.id;
    const { planId, startDate, endDate, autoRenew = true } = req.body;

    const plan = await MembershipPlan.findByPk(planId);
    if (!plan) return res.status(404).json({ message: 'Plan not found' });

    const m = await Membership.create({ memberId, planId, startDate: startDate || new Date(), endDate: endDate || null, status: 'active', autoRenew });
    res.status(201).json(m);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyMemberships = async (req, res) => {
  try {
    const rows = await Membership.findAll({ where: { memberId: req.user.id }, include: [{ model: MembershipPlan, as: 'plan' }] });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.cancelMembership = async (req, res) => {
  try {
    const m = await Membership.findByPk(req.params.id);
    if (!m) return res.status(404).json({ message: 'Not found' });
    if (m.memberId !== req.user.id && req.user.role !== 'superadmin') return res.status(403).json({ message: 'Not allowed' });
    m.status = 'cancelled';
    await m.save();
    res.json({ message: 'Cancelled', membership: m });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
