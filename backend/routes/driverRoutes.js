const express = require("express");
const { loginDriver, getDriverDashboard } = require("../controllers/driverController");
const authenticate = require("../middleware/auth");

const router = express.Router();

router.post("/login", loginDriver);
router.get("/dashboard", authenticate("driver"), getDriverDashboard);

module.exports = router;
