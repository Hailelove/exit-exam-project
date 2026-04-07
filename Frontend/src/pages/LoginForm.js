import React, { useState } from "react";
import axios from "axios";
import {
  Mail,
  Lock,
  User,
  IdCard,
  Loader2,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";

const LoginForm = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(""); 
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    student_id: "",
    password: "",
    confirmpassword: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    // 1. Validation for Registration
    if (!isLogin && formData.password !== formData.confirmpassword) {
      setError("Passwords do not match!");
      setLoading(false);
      return;
    }

    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";

    // 2. Prepare Payload
    // If logging in, 'email' field acts as the identifier (Name/ID/Email)
    const payload = isLogin
      ? { identifier: formData.email, password: formData.password }
      : {
          name: formData.name,
          student_id: formData.student_id,
          email: formData.email,
          password: formData.password,
        }; // Notice we EXCLUDE confirmpassword here
    try {
      const response = await axios.post(
        `http://localhost:5000${endpoint}`,
        payload,
      );

      if (isLogin) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        window.location.href =
          response.data.user.role === "admin" ? "/admin" : "/courses";
      } else {
        // --- SUCCESS UI LOGIC ---
        setSuccess("Registration successful! You can now log in.");
        setFormData({
          name: "",
          email: "",
          student_id: "",
          password: "",
          confirmpassword: "",
        });

        // Wait 3 seconds so they can read the message, then flip to login
        setTimeout(() => {
          setIsLogin(true);
          setSuccess("");
        }, 3500);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 border border-slate-100">
        <div className="text-center mb-8">
          <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-lg">
            <ShieldCheck className="text-white" size={28} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            SWE Exit Exam
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            {isLogin
              ? "Welcome back! Please sign in."
              : "Create your student account"}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 rounded text-sm font-medium">
            {error}
          </div>
        )}
        {/* SUCCESS MESSAGE UI */}
        {success && (
          <div className="mb-4 p-3 bg-green-50 border-l-4 border-green-500 text-green-700 rounded flex items-center gap-2 text-sm font-medium animate-in fade-in zoom-in duration-300">
            <CheckCircle size={18} />
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Registration Fields ONLY */}
          {!isLogin && (
            <>
              <div className="relative">
                <User
                  className="absolute left-3 top-3.5 text-slate-400"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
              <div className="relative">
                <IdCard
                  className="absolute left-3 top-3.5 text-slate-400"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Student ID (e.g. SWE/001/15)"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  onChange={(e) =>
                    setFormData({ ...formData, student_id: e.target.value })
                  }
                />
              </div>
            </>
          )}

          {/* Shared Fields (Login/Register) */}
          <div className="relative">
            <Mail
              className="absolute left-3 top-3.5 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder={isLogin ? "Name, ID or Email" : "Email Address"}
              required
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div className="relative">
            <Lock
              className="absolute left-3 top-3.5 text-slate-400"
              size={18}
            />
            <input
              type="password"
              placeholder="Password"
              required
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>

          {/* Confirm Password Field ONLY for Register */}
          {!isLogin && (
            <div className="relative">
              <Lock
                className="absolute left-3 top-3.5 text-slate-400"
                size={18}
              />
              <input
                type="password"
                placeholder="Confirm password"
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                onChange={(e) =>
                  setFormData({ ...formData, confirmpassword: e.target.value })
                }
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-200 active:scale-95 disabled:opacity-70"
          >
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : isLogin ? (
              "Sign In"
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-slate-100 pt-6">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError(""); // Clear error when switching
            }}
            className="text-blue-600 hover:text-blue-800 text-sm font-semibold transition-colors"
          >
            {isLogin
              ? "Don't have an account? Sign Up"
              : "Already have an account? Log In" }
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
