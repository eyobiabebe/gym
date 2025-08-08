const { UserModel,MembershipModel,UserMembership } = require("../models");
const generateToken = require("../utils/generateToken");
const { calculateRemainingDays } = require("../utils/membershipHelper");

exports.register = async (req, res) => {
  const { fullName, email, password, role } = req.body;

  try {
    const existingUser = await UserModel.findOne({ where: { email } });
    if (existingUser) return res.status(400).json({ message: "User exists" });

    const user = await UserModel.create({ fullName, email, password, role });
    const token = generateToken(user);

    res.status(201).json({
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await UserModel.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = generateToken(user);

    res.json({
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.chooseMembership = async (req, res) => {
  const userId = req.user.id;
  const { membershipId } = req.body;

  try {
    const membership = await MembershipModel.findByPk(membershipId);
    if (!membership) {
      return res.status(404).json({ error: "Membership not found" });
    }

    // Check if user already has a membership record
    const existing = await UserMembership.findOne({
      where: { userId }
    });

    if (existing) {
      // Update membershipId if record exists
      await UserMembership.update(
        { membershipId, startDate: new Date() },
        { where: { userId } }
      );
    } else {
      // Create new UserMembership record
      await UserMembership.create({
        userId,
        membershipId,
        startDate: new Date()
      });
    }

    res.status(200).json({ message: "Membership selected successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
};


