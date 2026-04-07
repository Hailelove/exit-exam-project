import React from "react";
import { GraduationCap, LogIn, LogOut } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  // const navigate = useNavigate();

  // Get user from storage
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    // Use window.location to force a full refresh on logout too
    window.location.href = "/";
  };

  return (
    <header className="bg-white border-b border-slate-180 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Branding */}
          {/* <Link to="/" className="flex items-center gap-3 group"> */}
          <div className="flex items-center gap-3 group">
            <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">
              <GraduationCap size={28} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-tight">
                SWE EXIT EXAM
              </h1>
              <p className="text-[10px] font-bold text-blue-600 tracking-[0.2em] uppercase">
                Mekdela Amba University
              </p>
            </div>
          </div>
            
          {/* </Link> */}

          {/* User Info / Logout (Conditional Rendering) */}
          <nav className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-sm font-bold text-slate-900">
                    {user.name}
                  </span>
                  <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold uppercase">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-all border border-red-100"
                >
                  <LogOut size={18} />
                  <span className="hidden md:inline">Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
              >
                <LogIn size={20} />
                Login
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
