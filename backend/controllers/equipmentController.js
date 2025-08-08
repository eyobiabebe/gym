const { EquipmentModel } = require("../models");

exports.addEquipment = async (req, res) => {
  const { name, status, lastMaintenance } = req.body;

  try {
    const equipment = await EquipmentModel.create({ name, status, lastMaintenance });
    res.status(201).json(equipment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getEquipments = async (req, res) => {
  try {
    const equipments = await EquipmentModel.findAll();
    res.json(equipments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateEquipment = async (req, res) => {
  const { id } = req.params;
  const { name, status, lastMaintenance } = req.body;

  try {
    const equipment = await EquipmentModel.findByPk(id);
    if (!equipment) return res.status(404).json({ message: "Equipment not found" });

    await equipment.update({ name, status, lastMaintenance });
    res.json(equipment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteEquipment = async (req, res) => {
  const { id } = req.params;

  try {
    const equipment = await EquipmentModel.findByPk(id);
    if (!equipment) return res.status(404).json({ message: "Equipment not found" });

    await equipment.destroy();
    res.json({ message: "Equipment deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
