const express = require("express");
const router = express.Router();
const {
  login,
  register,
  getAllUsers,
  deleteUser,
} = require("../controllers/authController");

router.post("/login", login);
router.post("/register", register);
router.get("/users", getAllUsers); // The endpoint for UserManagement.js
router.delete("/users/:id", deleteUser);

module.exports = router;
