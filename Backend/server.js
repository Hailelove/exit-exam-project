const express = require("express");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes"); //Check file name matches exactly
const questionRoutes = require("./routes/questionRoutes");
const courseRoutes = require("./routes/courseRoutes");
const app = express();

// Middleware
app.use(cors()); // this allow  my react app to talk to this backend
app.use(express.json()); // Allows parsing of JSON from Axios

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/courses", courseRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
