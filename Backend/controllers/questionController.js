const pool = require("../config/db");

const addQuestion = async (req, res) => {
  const { course_name, difficulty, question_text, options, correct_option } =
    req.body;

  try {
    // Ensure options are stored as a JSON string for PostgreSQL JSONB column
    const result = await pool.query(
      "INSERT INTO questions (course_name, difficulty, question_text, options, correct_option) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [
        course_name,
        difficulty,
        question_text,
        JSON.stringify(options),
        correct_option,
      ],
    );
    res
      .status(201)
      .json({ message: "Question added!", question: result.rows[0] });
  } catch (err) {
    console.error("Database Error:", err.message);
    res.status(500).json({ message: "Database error: " + err.message });
  }
};
//For bulkImport
const bulkImport = async (req, res) => {
  const { questions } = req.body; // Array of objects

  try {
    // Start a transaction for speed and safety
    await pool.query("BEGIN");

    for (let q of questions) {
      await pool.query(
        "INSERT INTO questions (course_name, difficulty, question_text, options, correct_option) VALUES ($1, $2, $3, $4, $5)",
        [
          q.course_name,
          q.difficulty,
          q.question_text,
          JSON.stringify(q.options),
          q.correct_option,
        ],
      );
    }

    await pool.query("COMMIT");
    res
      .status(201)
      .json({ message: "Bulk import successful", count: questions.length });
  } catch (err) {
    await pool.query("ROLLBACK");
    console.error(err);
    res.status(500).json({ message: "Error during bulk import" });
  }
};

const getQuestionStats = async (req, res) => {
  try {
    // This query counts questions grouped by course_name
    const result = await pool.query(`
      SELECT course_name, COUNT(*) as count 
      FROM questions 
      GROUP BY course_name 
      ORDER BY course_name ASC
    `);

    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Stats Error:", err.message);
    res.status(500).json({ message: "Failed to load course statistics" });
  }
};

const getQuizByCourse = async (req, res) => {
  const { courseId } = req.params;
  try {
    // We join the tables so we don't need a hardcoded courseMap anymore!
    const result = await pool.query(
      `SELECT q.* 
       FROM questions q
       JOIN courses c ON q.course_name = c.course_name
       WHERE c.id = $1 
       ORDER BY RANDOM() LIMIT 100`,
      [courseId],
    );

    if (result.rows.length === 0) {
      // Logic fallback: If your questions table uses course_slug instead of name
      // Try searching directly by course_id if you have that column in questions
      return res
        .status(404)
        .json({ message: "No questions found for this course ID" });
    }

    res.json(result.rows);
  } catch (err) {
    console.error("Exam Fetch Error:", err.message);
    res.status(500).json({ error: "Server Error" });
  }
};

module.exports = {
  addQuestion,
  bulkImport,
  getQuestionStats,
  getQuizByCourse,
};
