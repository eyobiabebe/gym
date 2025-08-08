const { ClassModel, UserModel } = require("../models");

exports.createClass = async (req, res) => {
  const { name, description, schedule, durationMinutes, capacity, trainerId } = req.body;

  try {
    // Validate trainer
    const trainer = await UserModel.findByPk(trainerId);
    if (!trainer || trainer.role !== "trainer") {
      return res.status(400).json({ message: "Invalid trainer ID" });
    }

    const gymClass = await ClassModel.create({
      name,
      description,
      schedule,
      durationMinutes,
      capacity,
      trainerId,
    });

    res.status(201).json(gymClass);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getClasses = async (req, res) => {
  try {
    const classes = await ClassModel.findAll({
      include: { model: UserModel, attributes: ["id", "fullName"] },
    });
    res.json(classes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateClass = async (req, res) => {
  const { id } = req.params;
  const { name, description, schedule, durationMinutes, capacity, trainerId } = req.body;

  try {
    const gymClass = await ClassModel.findByPk(id);
    if (!gymClass) return res.status(404).json({ message: "Class not found" });

    if (trainerId) {
      const trainer = await UserModel.findByPk(trainerId);
      if (!trainer || trainer.role !== "trainer") {
        return res.status(400).json({ message: "Invalid trainer ID" });
      }
    }

    await gymClass.update({ name, description, schedule, durationMinutes, capacity, trainerId });
    res.json(gymClass);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteClass = async (req, res) => {
  const { id } = req.params;

  try {
    const gymClass = await ClassModel.findByPk(id);
    if (!gymClass) return res.status(404).json({ message: "Class not found" });

    await gymClass.destroy();
    res.json({ message: "Class deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
