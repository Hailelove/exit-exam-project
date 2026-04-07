import React, { useState, useEffect } from "react";
import axios from "axios";
import { BookOpen, RefreshCw, AlertCircle } from "lucide-react";

const CourseManagement = () => {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/questions/stats");
      setStats(res.data);
    } catch (err) {
      console.error("Error fetching stats");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-slate-800">
          Question Bank Overview
        </h3>
        <button
          onClick={fetchStats}
          // onClick={() => window.location.reload()}
          className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg transition-all"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh Data
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((course, idx) => {
          const percentage = Math.min((course.count / 300) * 100, 100);
          return (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-300 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="bg-blue-50 p-2.5 rounded-xl group-hover:bg-blue-600 transition-colors">
                  <BookOpen
                    size={20}
                    className="text-blue-600 group-hover:text-white"
                  />
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full ${course.count < 50 ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}
                >
                  {course.count} Qs
                </span>
              </div>
              <h4 className="font-bold text-slate-800 text-sm mb-3 line-clamp-1">
                {course.course_name}
              </h4>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-bold uppercase text-slate-400">
                  <span>Progress</span>
                  <span>{Math.round(percentage)}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 ${percentage === 100 ? "bg-green-500" : "bg-blue-500"}`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {stats.length === 0 && !loading && (
        <div className="bg-amber-50 border border-amber-100 p-8 rounded-2xl text-center">
          <AlertCircle className="mx-auto text-amber-500 mb-2" />
          <p className="text-amber-700 font-medium">
            No questions found in the bank. Start by adding some!
          </p>
        </div>
      )}
    </div>
  );
};

export default CourseManagement;
