const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");
require("dotenv").config();

const loginDriver = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  try {
    const [rows] = await pool.execute(
      `SELECT d.id, d.vendor_id, d.driver_name, d.email, d.password, v.vendor_name
       FROM drivers d
       LEFT JOIN vendors v ON v.id = d.vendor_id
       WHERE d.email = ?`,
      [email]
    );
    const driver = rows[0];

    if (!driver) {
      return res.status(404).json({ message: "Email not registered." });
    }

    const validPassword = await bcrypt.compare(password, driver.password);
    if (!validPassword) {
      return res.status(401).json({ message: "Incorrect password." });
    }

    const token = jwt.sign(
      {
        id: driver.id,
        email: driver.email,
        role: "driver",
        vendor_id: driver.vendor_id
      },
      process.env.JWT_SECRET
    );

    return res.json({
      message: "Login successful.",
      token,
      driver: {
        id: driver.id,
        vendor_id: driver.vendor_id,
        driver_name: driver.driver_name,
        vendor_name: driver.vendor_name,
        email: driver.email
      }
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error.", error: error.message });
  }
};

const getDriverDashboard = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT d.id, d.driver_name, d.email, d.vendor_id, v.vendor_name
       FROM drivers d
       LEFT JOIN vendors v ON v.id = d.vendor_id
       WHERE d.id = ?`,
      [req.user.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Driver not found." });
    }

    return res.json({
      message: "Driver dashboard data fetched successfully.",
      data: rows[0]
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error.", error: error.message });
  }
};

module.exports = { loginDriver, getDriverDashboard };
