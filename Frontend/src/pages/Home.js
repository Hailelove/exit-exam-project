import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ShieldAlert,
  BookOpen,
  BarChart3,
  Clock,
} from "lucide-react";
import bgImage from "./image/homepage.jpg";

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <BookOpen size={28} />,
      title: "Rich Question Bank",
      desc: "Practice with real Software Engineering exit exam questions.",
    },
    {
      icon: <BarChart3 size={28} />,
      title: "Track Progress",
      desc: "Monitor your performance and improve weak areas.",
    },
    {
      icon: <Clock size={28} />,
      title: "Timed Exams",
      desc: "Simulate real exam environment with time limits.",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-slate-50 to-white">
      {/* HERO SECTION */}
      <section
        className="relative py-24 px-6 overflow-hidden opacity-80"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/40 -z-10"></div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <span className="inline-block px-4 py-1 text-xs font-semibold tracking-widest uppercase bg-blue-100 text-blue-600 rounded-full mb-6">
            🎓 Exit Exam Quetion Bank
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 text-white">
            Master Your{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Software Engineering
            </span>{" "}
            Exit Exam
          </h1>

          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Practice real exam questions, track your progress, and confidently
            pass your national competency assessment.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => navigate("/login")}
              className="
    px-8 py-4 
    bg-gradient-to-r from-blue-600 to-indigo-600 
    text-white font-semibold 
    rounded-xl 
    shadow-lg 
    flex items-center justify-center gap-2

    transition-transform transition-colors transition-shadow duration-300 ease-in-out

    hover:scale-105 
    hover:shadow-xl 
    hover:bg-blue-800 
    hover:text-black
    hover:backdrop-opacity-95
  "
            >
              Start Practicing <ArrowRight size={20} />
            </button>

            <div className="flex items-center justify-center gap-2 text-white/90 px-6 py-4 border border-white/30 rounded-xl bg-black/30 shadow-sm">
              <ShieldAlert size={18} />
              <span className="text-sm">Login Required</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            Why Use This Platform?
          </h2>
          <p className="text-slate-500">
            Everything you need to succeed in your exit exam
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="group p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="mb-5 text-blue-600 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {f.title}
              </h3>

              <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
