const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");
require("dotenv").config();

const registerVendor = async (req, res) => {
  const { vendor_name, email, password } = req.body;

  if (!vendor_name || !email || !password) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    const [existing] = await pool.execute("SELECT id FROM vendors WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(409).json({ message: "Email already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await pool.execute(
      "INSERT INTO vendors (vendor_name, email, password) VALUES (?, ?, ?)",
      [vendor_name, email, hashedPassword]
    );

    return res.status(201).json({ message: "Vendor registered successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Server error.", error: error.message });
  }
};

const loginVendor = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  try {
    const [rows] = await pool.execute("SELECT * FROM vendors WHERE email = ?", [email]);
    const vendor = rows[0];
    if (!vendor) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const validPassword = await bcrypt.compare(password, vendor.password);
    if (!validPassword) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const token = jwt.sign(
      { id: vendor.id, email: vendor.email, role: "vendor" },
      process.env.JWT_SECRET
    );

    return res.json({
      message: "Login successful.",
      token,
      vendor: { id: vendor.id, vendor_name: vendor.vendor_name, email: vendor.email }
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error.", error: error.message });
  }
};

const getVendorDashboard = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT id, vendor_name, email FROM vendors WHERE id = ?",
      [req.user.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: "Vendor not found." });
    }

    return res.json({
      message: "Vendor dashboard data fetched successfully.",
      data: rows[0]
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error.", error: error.message });
  }
};

module.exports = { registerVendor, loginVendor, getVendorDashboard };
