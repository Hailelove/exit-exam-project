import React, { useState } from "react";
import {
  LayoutDashboard,
  FilePlus,
  BookOpen,
  Upload,
  Database,
  Users,
  PersonStanding,
} from "lucide-react";
import QuestionForm from "./QuestionForm.js";
import BulkImport from "./BulkImport.js";
import CourseStats from "./CourseManagement.js";
import UserManagement from "./UserManagement.js";
import SetCourse from "./SetCourse.js";
import TopScorer from "./TopScorer.js";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("set");

  const menuItems = [
    { id: "set", label: "Set Course", icon: <BookOpen size={20} /> },
    { id: "add", label: "Add Question", icon: <FilePlus size={20} /> },
    { id: "import", label: "Bulk Import", icon: <Upload size={20} /> },
    { id: "manage", label: "Manage course", icon: <Database size={20} /> },
    { id: "users", label: "Manage user", icon: <Users size={20} /> },
    { id: "top", label: "Top Scorer", icon: <PersonStanding size={20} /> },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-100 text-black p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="bg-blue-500 p-2 rounded-lg shadow-lg shadow-blue-500/20">
            <LayoutDashboard size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Admin Dashboard</h1>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800">
            {menuItems.find((i) => i.id === activeTab).label}
          </h2>
          <p className="text-slate-500">
            {activeTab === "users"
              ? "View and manage registered students."
              : "Manage your 14 course question bank."}
          </p>
        </header>

        {/* Dynamic Section */}
        <section className="animate-in fade-in duration-500">
          {activeTab === "add" && (
            <div className="max-w-4xl bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
              <QuestionForm />
            </div>
          )}

          {activeTab === "import" && (
            <div className="max-w-4xl bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
              <BulkImport />
            </div>
          )}

          {activeTab === "manage" && <CourseStats />}

          {activeTab === "users" && <UserManagement />}
        </section>
        <section>
          {/* NEW SECTION FOR SETTING COURSE */}
          {activeTab === "set" && (
            <div className="max-w-4xl bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
              <SetCourse />
            </div>
          )}

          {activeTab === "add" && (
            <div className="max-w-4xl bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
              <QuestionForm />
            </div>
          )}

          {activeTab === "top" && (
            <div className="max-w-4xl bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
              <TopScorer />
            </div>
          )}
          {/* ... rest of your tabs */}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
