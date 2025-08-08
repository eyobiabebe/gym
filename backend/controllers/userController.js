const { UserModel, MembershipModel } = require("../models");

exports.getProfile = async (req, res) => {
  try {
    const user = await UserModel.findByPk(req.user.id, {
      attributes: ["id", "fullName", "email", "role", "createdAt"],
      include: {
        model: MembershipModel,
        attributes: ["id", "type", "price", "durationInMonths"],
      },
    });
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
