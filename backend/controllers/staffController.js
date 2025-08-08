const { StaffModel } = require("../models");

exports.createStaff = async (req, res) => {
  const { fullName, role, email, phone } = req.body;

  try {
    const staff = await StaffModel.create({ fullName, role, email, phone });
    res.status(201).json(staff);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getStaffList = async (req, res) => {
  try {
    const staff = await StaffModel.findAll();
    res.json(staff);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateStaff = async (req, res) => {
  const { id } = req.params;
  const { fullName, role, email, phone } = req.body;

  try {
    const staff = await StaffModel.findByPk(id);
    if (!staff) return res.status(404).json({ message: "Staff not found" });

    await staff.update({ fullName, role, email, phone });
    res.json(staff);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteStaff = async (req, res) => {
  const { id } = req.params;

  try {
    const staff = await StaffModel.findByPk(id);
    if (!staff) return res.status(404).json({ message: "Staff not found" });

    await staff.destroy();
    res.json({ message: "Staff deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
