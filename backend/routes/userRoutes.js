const express = require("express");
const { registerUser, loginUser, getUserDashboard } = require("../controllers/userController");
const authenticate = require("../middleware/auth");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/dashboard", authenticate("user"), getUserDashboard);

module.exports = router;
