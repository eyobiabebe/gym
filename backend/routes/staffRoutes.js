const express = require("express");
const router = express.Router();
const staffController = require("../controllers/staffController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/" , authMiddleware, roleMiddleware("admin"), staffController.createStaff);
router.get("/", authMiddleware, staffController.getStaffList);
router.put("/:id" , authMiddleware, roleMiddleware("admin"), staffController.updateStaff);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), staffController.deleteStaff);

module.exports = router;
