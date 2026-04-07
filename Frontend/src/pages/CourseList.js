import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  BarChart3,
  Bot,
  Brain,
  Database,
  ClipboardCheck,
  Code2,
  GitBranch,
  RefreshCcw,
  Component,
  Globe,
  Braces,
  Cpu,
  Layers,
  Shield,
  Network,
  FileText,
  Users,
  BookOpen,
} from "lucide-react";

// 1. Icon Mapper: Links your database 'course_slug' to a Lucide Icon
const iconMap = {
  fp: { icon: <Code2 />, color: "bg-blue-500" },
  dsa: { icon: <Braces />, color: "bg-indigo-500" },
  oop: { icon: <Component />, color: "bg-cyan-500" },
  wp: { icon: <Globe />, color: "bg-green-500" },
  mad: { icon: <Code2 />, color: "bg-slate-700" },
  fds: { icon: <Database />, color: "bg-orange-500" },
  os: { icon: <Cpu />, color: "bg-purple-500" },
  fse: { icon: <Layers />, color: "bg-red-500" },
  sre: { icon: <FileText />, color: "bg-emerald-500" },
  sad: { icon: <GitBranch />, color: "bg-pink-500" },
  spm: { icon: <Users />, color: "bg-yellow-600" },
  stqa: { icon: <ClipboardCheck />, color: "bg-teal-500" },
  sem: { icon: <RefreshCcw />, color: "bg-violet-500" },
  fn: { icon: <Network />, color: "bg-gray-500" },
  fai: { icon: <Brain />, color: "bg-pink-500" },
  fml: { icon: <Bot />, color: "bg-yellow-500" },
  fbd: { icon: <BarChart3 />, color: "bg-red-500" },
  fss: { icon: <Shield />, color: "bg-cyan-500" },
};

const CourseList = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : { name: "Student" };

  // 2. Fetch Dynamic Courses from Backend
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/courses/");
        setCourses(res.data); // This assumes res.data is an array of {id, course_name, course_slug}
      } catch (err) {
        console.error("Error fetching courses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        Loading Courses...
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-black text-slate-900 leading-tight">
            Hello, Dear <span className="text-blue-600">{user.name}</span>!
          </h2>
          <p className="text-slate-500 mt-2 text-lg">
            Pick a course to start your practice.
          </p>
        </div>

        {/* Dynamic Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courses.map((course) => {
            // Get icon/color based on slug, fallback to BookOpen if slug doesn't match
            const config = iconMap[course.course_slug] || {
              icon: <BookOpen />,
              color: "bg-slate-400",
            };

            return (
              <button
                key={course.id}
                onClick={() => navigate(`/quiz/${course.id}`)}
                className="group bg-white p-7 rounded-3xl border border-slate-100 hover:border-blue-500 hover:shadow-2xl transition-all text-left relative overflow-hidden"
              >
                <div
                  className={`${config.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-current/20 group-hover:scale-110 transition-transform`}
                >
                  {React.cloneElement(config.icon, { size: 28 })}
                </div>
                <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors leading-snug">
                  {course.course_name}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Course ID: {course.course_slug}
                </p>{" "}
                {/*course.id  */}
                <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center">
                  <span className="text-slate-400 text-[10px] uppercase font-black tracking-widest">
                    Exam Module
                  </span>
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <ChevronRight size={16} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const ChevronRight = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export default CourseList;
