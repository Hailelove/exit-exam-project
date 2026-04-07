const pool = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER LOGIC
const register = async (req, res) => {
  const { name, student_id, email, password } = req.body;

  try {
    // 1. Check if user already exists (Check by ID and Email)
    const userExists = await pool.query(
      "SELECT * FROM users WHERE student_id = $1 OR email = $2",
      [student_id, email],
    );

    if (userExists.rows.length > 0) {
      return res
        .status(400)
        .json({ message: "Student ID or Email already exists" });
    }

    // 2. Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Save to PostgreSQL
    const newUser = await pool.query(
      "INSERT INTO users (name, student_id, email, password, role) VALUES ($1, $2, $3, $4, 'student') RETURNING id, name, email",
      [name, student_id, email, hashedPassword],
    );

    res.status(201).json({
      message: "Registration successful!",
      user: newUser.rows[0],
    });
  } catch (err) {
    console.error("Register Error:", err.message);
    res.status(500).json({ message: "Server error during registration" });
  }
};

// LOGIN LOGIC
const login = async (req, res) => {
  const { identifier, password } = req.body;

  try {
    // Search by Name (ILIKE for case-insensitive), ID, or Email
    const userQuery = await pool.query(
      "SELECT * FROM users WHERE name ILIKE $1 OR student_id = $1 OR email = $1",
      [identifier],
    );

    if (userQuery.rows.length === 0) {
      return res.status(401).json({ message: "User not found" });
    }

    const user = userQuery.rows[0];

    // Compare Bcrypt hashes
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Sign JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "24h" },
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        role: user.role,
        student_id: user.student_id,
      },
    });
  } catch (err) {
    console.error("Login Error:", err.message);
    res.status(500).json({ message: "Database or Server error" });
  }
};
// Get all registered students
const getAllUsers = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, email, student_id, created_at FROM users WHERE role = 'student' ORDER BY created_at DESC",
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Fetch Users Error:", err.message);
    res.status(500).json({ message: "Failed to load student directory" });
  }
};

// Optional: Delete a user
const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM users WHERE id = $1 AND role = 'student'", [
      id,
    ]);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting user" });
  }
};
// --- EXPORT BOTH ---
module.exports = { login, register, getAllUsers, deleteUser };
