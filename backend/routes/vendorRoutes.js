const express = require("express");
const {
  registerVendor,
  loginVendor,
  getVendorDashboard
} = require("../controllers/vendorController");
const authenticate = require("../middleware/auth");

const router = express.Router();

router.post("/register", registerVendor);
router.post("/login", loginVendor);
router.get("/dashboard", authenticate("vendor"), getVendorDashboard);

module.exports = router;
