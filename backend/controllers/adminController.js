const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");
require("dotenv").config();

const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  try {
    const [rows] = await pool.execute("SELECT * FROM admins WHERE email = ?", [email]);
    const admin = rows[0];

    if (!admin) {
      return res.status(404).json({ message: "Email not registered." });
    }

    const validPassword = await bcrypt.compare(password, admin.password);
    if (!validPassword) {
      return res.status(401).json({ message: "Incorrect password." });
    }

    const token = jwt.sign(
      { id: admin.id, email: admin.email, role: "admin" },
      process.env.JWT_SECRET
    );

    return res.json({
      message: "Login successful.",
      token,
      admin: { id: admin.id, name: admin.name, email: admin.email }
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error.", error: error.message });
  }
};

const getAdminDashboard = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT id, name, email FROM admins WHERE id = ?", [req.user.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Admin not found." });
    }

    return res.json({
      message: "Admin dashboard data fetched successfully.",
      data: rows[0]
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error.", error: error.message });
  }
};

module.exports = { loginAdmin, getAdminDashboard };
