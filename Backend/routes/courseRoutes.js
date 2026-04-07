const express = require("express");
const auth = require("../middleware/auth");
const router = express.Router();

const { addCourse, getCourses } = require("../controllers/courseController");

// Anyone logged in can get courses
router.get("/", getCourses);

// ONLY admins should be allowed to add courses
// router.post("/", addCourse);
router.post(
  "/",
  auth,
  (req, res, next) => {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }
    next();
  },
  addCourse,
);

module.exports = router;
