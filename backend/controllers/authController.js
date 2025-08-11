const { UserModel,MembershipModel,UserMembership } = require("../models");
const generateToken = require("../utils/generateToken");
const { calculateRemainingDays } = require("../utils/membershipHelper");
const { sendResetEmail } = require("../utils/mailer");
const crypto = require('crypto');
const { Op } = require("sequelize");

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

// OAuth callback handler (used by route after passport auth)
exports.oauthCallback = async (req, res) => {
  // passport sets req.user
  if (!req.user) return res.status(400).json({ message: "OAuth failed" });
  const token = generateToken(req.user);
  // send token JSON, or redirect to frontend with token in query/hash
  return res.json({ token, user: { id: req.user.id, email: req.user.email, fullName: req.user.fullName }});
};

// Forgot password
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await UserModel.findOne({ where: { email } });
    console.log(user.email);
    if (!user) return res.status(404).json({ message: "User not found" });

    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenHash = crypto.createHash("sha256").update(resetToken).digest("hex");

    user.passwordResetToken = resetTokenHash;
    user.passwordResetExpires = Date.now() + 60 * 60 * 1000; // 1 hour
    await user.save();

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
    await sendResetEmail(user.email, resetUrl);

    return res.json({ message: "Password reset email sent" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Reset password
exports.resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;
  try {
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    console.log(tokenHash);
    const user = await UserModel.findOne({
      where: {
        passwordResetToken: tokenHash,
        passwordResetExpires: { [Op.gt]: Date.now() }
      }
    });
    if (!user) return res.status(400).json({ message: "Invalid or expired token" });

    user.password = password; // hook will hash it
    user.passwordResetToken = null;
    user.passwordResetExpires = null;
    await user.save();

    return res.json({ message: "Password reset successful" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};


