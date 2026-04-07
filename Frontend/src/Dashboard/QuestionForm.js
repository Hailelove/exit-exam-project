import React, { useState, useEffect } from "react";
import axios from "axios";
import { Save, CheckCircle2, AlertCircle } from "lucide-react";

const QuestionForm = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const [dbCourses, setDbCourses] = useState([]);

  const [formData, setFormData] = useState({
    course_name: "",
    difficulty: "Medium",
    question_text: "",
    options: ["", "", "", ""],
    correct_option: null,
  });

  // ✅ Fetch courses from backend
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/courses");
        setDbCourses(res.data);

        // Optional: set default course if exists
        if (res.data.length > 0) {
          setFormData((prev) => ({
            ...prev,
            course_name: res.data[0].course_name,
          }));
        }
      } catch (err) {
        console.error("Failed to fetch courses");
      }
    };

    fetchCourses();
  }, []);

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.correct_option === null) {
      setMessage({
        type: "error",
        text: "Please select the correct answer radio button!",
      });
      return;
    }

    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/questions/add", formData);

      setMessage({ type: "success", text: "Question saved successfully!" });

      // Reset only question fields
      setFormData((prev) => ({
        ...prev,
        question_text: "",
        options: ["", "", "", ""],
        correct_option: null,
      }));
    } catch (err) {
      setMessage({ type: "error", text: "Failed to save question." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-slate-100"
    >
      {message.text && (
        <div
          className={`p-4 rounded-lg flex items-center gap-2 ${
            message.type === "success"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2 size={18} />
          ) : (
            <AlertCircle size={18} />
          )}
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        {/* ✅ Dynamic Course Dropdown */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Select Course
          </label>
          <select
            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.course_name}
            onChange={(e) =>
              setFormData({ ...formData, course_name: e.target.value })
            }
          >
            <option value="">Select Course</option>
            {dbCourses.map((c) => (
              <option key={c.id} value={c.course_name}>
                {c.course_name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Difficulty
          </label>
          <select
            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.difficulty}
            onChange={(e) =>
              setFormData({ ...formData, difficulty: e.target.value })
            }
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Question Text
        </label>
        <textarea
          rows="3"
          required
          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter the technical question..."
          value={formData.question_text}
          onChange={(e) =>
            setFormData({ ...formData, question_text: e.target.value })
          }
        ></textarea>
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-semibold text-slate-700">
          Options (Select the correct one)
        </label>

        {formData.options.map((opt, i) => (
          <div key={i} className="flex items-center gap-3 group">
            <input
              type="radio"
              name="correct"
              required
              checked={formData.correct_option === i}
              onChange={() => setFormData({ ...formData, correct_option: i })}
              className="w-5 h-5 text-blue-600 cursor-pointer"
            />

            <input
              type="text"
              required
              placeholder={`Option ${i + 1}`}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              value={opt}
              onChange={(e) => handleOptionChange(i, e.target.value)}
            />
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <Save size={20} />
        {loading ? "Saving..." : "Save to Question Bank"}
      </button>
    </form>
  );
};

export default QuestionForm;
