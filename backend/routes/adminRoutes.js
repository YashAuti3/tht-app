const express = require("express");
const { loginAdmin, getAdminDashboard } = require("../controllers/adminController");
const authenticate = require("../middleware/auth");

const router = express.Router();

router.post("/login", loginAdmin);
router.get("/dashboard", authenticate("admin"), getAdminDashboard);

module.exports = router;
