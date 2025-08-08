const { UserMembership, MembershipModel, UserModel } = require("../models");
const { addMonths, differenceInDays, differenceInMonths } = require("date-fns");

exports.createMembership = async (req, res) => {
  const { type, price, durationInMonths, description } = req.body;

  try {
    const membership = await MembershipModel.create({
      type,
      price,
      durationInMonths,
      description,
    });
    res.status(201).json(membership);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getMemberships = async (req, res) => {
  try {
    const memberships = await MembershipModel.findAll();
    res.json(memberships);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateMembership = async (req, res) => {
  const { id } = req.params;
  const { type, price, durationInMonths, description } = req.body;

  try {
    const membership = await MembershipModel.findByPk(id);
    if (!membership) return res.status(404).json({ message: "Membership not found" });

    await membership.update({ type, price, durationInMonths, description });
    res.json(membership);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteMembership = async (req, res) => {
  const { id } = req.params;

  try {
    const membership = await MembershipModel.findByPk(id);
    if (!membership) return res.status(404).json({ message: "Membership not found" });

    await membership.destroy();
    res.json({ message: "Membership deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getMembershipStatus = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log("looking for", userId);
    const userMembership = await UserMembership.findOne({
      where: { userId },
      include: [MembershipModel, UserModel],
    });

    if (!userMembership) {
      return res.status(404).json({ message: "No active membership found." });
    }

    const { startDate } = userMembership;
    const duration = userMembership.Membership.durationInMonths;

    const endDate = addMonths(new Date(startDate), duration);
    const today = new Date();

    const daysRemaining = differenceInDays(endDate, today);
    const monthsRemaining = differenceInMonths(endDate, today);

    return res.status(200).json({
      user: {
        id: userMembership.User.id,
        name: userMembership.User.fullName,
        email: userMembership.User.email,
      },
      membership: {
        type: userMembership.Membership.type,
        price: userMembership.Membership.price,
        durationInMonths: duration,
        startDate,
        endDate,
        daysRemaining: daysRemaining > 0 ? daysRemaining : 0,
        monthsRemaining: monthsRemaining > 0 ? monthsRemaining : 0,
        status: daysRemaining > 0 ? "active" : "expired",
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong." });
  }
};

exports.getUserMembershipStatusByAdmin = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await UserModel.findByPk(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const userMembership = await UserMembership.findOne({
      where: { userId },
      include: [MembershipModel, UserModel],
    });

    if (!userMembership) {
      return res.status(404).json({ message: "No active membership found." });
    }

    const { startDate } = userMembership;
    const duration = userMembership.Membership.durationInMonths;

    const endDate = addMonths(new Date(startDate), duration);
    const today = new Date();

    const daysRemaining = differenceInDays(endDate, today);
    const monthsRemaining = differenceInMonths(endDate, today);

    return res.status(200).json({
      user: {
        id: user.id,
        name: user.fullName,
        email: user.email,
      },
      membership: {
        type: userMembership.Membership.type,
        price: userMembership.Membership.price,
        durationInMonths: duration,
        startDate,
        endDate,
        daysRemaining: daysRemaining > 0 ? daysRemaining : 0,
        monthsRemaining: monthsRemaining > 0 ? monthsRemaining : 0,
        status: daysRemaining > 0 ? "active" : "expired",
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
};