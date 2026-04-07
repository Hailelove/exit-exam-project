const pool = require("../config/db");

const addCourse = async (req, res) => {
  const { course_name, course_slug } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO courses (course_name, course_slug) VALUES ($1, $2) RETURNING *",
      [course_name, course_slug],
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: err.message || "Server Error",
    });
  }
};

const getCourses = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM courses ORDER BY course_name ASC",
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).send("Server Error");
  }
};

module.exports = { addCourse, getCourses };
