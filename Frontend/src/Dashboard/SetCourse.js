import React, { useState } from "react";
import axios from "axios";

const SetCourse = () => {
  const [course, setCourse] = useState({ course_name: "", course_slug: "" });
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/courses/", course);
      setMessage({ type: "success", text: "Course added successfully!" });
      setCourse({ course_name: "", course_slug: "" });
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.error || "Error adding course",
      });
    }
  };

  return (
    <div className="max-w-md">
      {message.text && (
        <div
          className={`p-4 rounded-lg mb-4 ${
            message.type === "success"
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-bold mb-2">
            Full Course Name
          </label>
          <input
            className="w-full p-3 border rounded-xl"
            placeholder="e.g. Web Programming"
            value={course.course_name}
            onChange={(e) =>
              setCourse({ ...course, course_name: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2">
            Short Slug (ID)
          </label>
          <input
            className="w-full p-3 border rounded-xl"
            placeholder="e.g. wp"
            value={course.course_slug}
            onChange={(e) =>
              setCourse({ ...course, course_slug: e.target.value })
            }
          />
        </div>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold">
          Save Course
        </button>
      </form>
    </div>
  );
};

export default SetCourse;
