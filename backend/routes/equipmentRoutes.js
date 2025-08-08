const express = require("express");
const router = express.Router();
const equipmentController = require("../controllers/equipmentController");

router.post("/", equipmentController.addEquipment);
router.get("/", equipmentController.getEquipments);
router.put("/:id", equipmentController.updateEquipment);
router.delete("/:id", equipmentController.deleteEquipment);

module.exports = router;
