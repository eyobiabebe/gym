const express = require("express");
const router = express.Router();
const membershipController = require("../controllers/membershipController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Admin-only routes
router.get("/status/me", authMiddleware, membershipController.getMembershipStatus);

// Admin-only routes
router.post("/", authMiddleware, roleMiddleware("admin"), membershipController.createMembership);
router.put("/:id", authMiddleware, roleMiddleware("admin"), membershipController.updateMembership);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), membershipController.deleteMembership);
router.get("/status/:id", authMiddleware, roleMiddleware("admin"), membershipController.getUserMembershipStatusByAdmin);


// Public
router.get("/", authMiddleware, membershipController.getMemberships);

module.exports = router;
