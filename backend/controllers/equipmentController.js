const { Equipment, Gym } = require('../models');

// Create new equipment
exports.createEquipment = async (req, res) => {
  try {
    const { gymId, name, serial, status, lastMaintenanceAt } = req.body;

    if (!gymId || !name) return res.status(400).json({ message: "Gym ID and name are required" });

    // Check if gym exists and gym_owner owns it
    const gym = await Gym.findByPk(gymId);
    if (!gym) return res.status(404).json({ message: "Gym not found" });

    if (req.user.role === "gym_owner" && gym.ownerId !== req.user.id) {
      return res.status(403).json({ message: "You can only manage your own gym's equipment" });
    }

    const equipment = await Equipment.create({ gymId, name, serial, status, lastMaintenanceAt });
    res.status(201).json(equipment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all equipment for a gym
exports.getEquipmentForGym = async (req, res) => {
  try {
    const { gymId } = req.params;

    const gym = await Gym.findByPk(gymId);
    if (!gym) return res.status(404).json({ message: "Gym not found" });

    // gym_owner can only see their own gym equipment
    if (req.user.role === "gym_owner" && gym.ownerId !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    const equipment = await Equipment.findAll({ where: { gymId } });
    res.json(equipment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update equipment
exports.updateEquipment = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, serial, status, lastMaintenanceAt } = req.body;

    const equipment = await Equipment.findByPk(id);
    if (!equipment) return res.status(404).json({ message: "Equipment not found" });

    const gym = await Gym.findByPk(equipment.gymId);
    if (req.user.role === "gym_owner" && gym.ownerId !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    await equipment.update({ name, serial, status, lastMaintenanceAt });
    res.json(equipment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete equipment
exports.deleteEquipment = async (req, res) => {
  try {
    const { id } = req.params;

    const equipment = await Equipment.findByPk(id);
    if (!equipment) return res.status(404).json({ message: "Equipment not found" });

    const gym = await Gym.findByPk(equipment.gymId);
    if (req.user.role === "gym_owner" && gym.ownerId !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    await equipment.destroy();
    res.json({ message: "Equipment deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
