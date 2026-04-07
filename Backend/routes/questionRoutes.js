const express = require("express");
const router = express.Router();
const {
  addQuestion,
  bulkImport,
  getQuestionStats,
  getQuizByCourse,
} = require("../controllers/questionController");

// This matches the frontend call: /api/questions/add
router.post("/add", addQuestion);
router.post("/bulk", bulkImport);
router.get("/stats", getQuestionStats); // The endpoint for CourseManagement.js
router.get("/quiz/:courseId", getQuizByCourse);
module.exports = router;
