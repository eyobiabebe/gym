const express = require("express");
const router = express.Router();
const classController = require("../controllers/classController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Admin and Trainer can create and manage classes
router.post("/", authMiddleware, roleMiddleware("admin", "trainer"), classController.createClass);
router.put("/:id", authMiddleware, roleMiddleware("admin", "trainer"), classController.updateClass);
router.delete("/:id", authMiddleware, roleMiddleware("admin", "trainer"), classController.deleteClass);

// Everyone (authenticated users) can view classes
router.get("/", authMiddleware, classController.getClasses);

module.exports = router;
