const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/select-membership",authMiddleware,authController.chooseMembership)



module.exports = router;
