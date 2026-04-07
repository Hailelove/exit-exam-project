import Dashboard from "./Dashboard/Dashboard.js";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import QuizPage from "./pages/QuizPage";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginForm from "./pages/LoginForm.js";
import CourseList from "./pages/CourseList.js";
import Header from "./pages/Header";
import Footer from "./pages/Footer";
import Home from "./pages/Home.js";
import PublicRoute from "./components/PublicRoute.js";
import axios from "axios";
import NotFound from "./components/NotFound.js";
function App() {
  // If your JWT token expires, this globally and force a logout.
  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response && error.response.status === 401) {
        // Token is invalid or expired
        localStorage.clear();
        window.location.href = "/login";
      }
      return Promise.reject(error);
    },
  );

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Header />

        {/* main flex-grow pushes footer to bottom if page content is short */}
        <main className="flex-grow">
          <Routes>
            {/*  Public pages: Users are redirected AWAY from these if already logged in  */}
            <Route
              path="/"
              element={
                <PublicRoute>
                  <Home />
                </PublicRoute>
              }
            />
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <LoginForm />
                </PublicRoute>
              }
            />

            {/* Protected Student Pages */}
            <Route
              path="/courses"
              element={
                <ProtectedRoute>
                  <CourseList />
                </ProtectedRoute>
              }
            />

            <Route
              path="/quiz/:courseId"
              element={
                <ProtectedRoute>
                  <QuizPage />
                </ProtectedRoute>
              }
            />

            {/* Protected Admin Pages */}
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute adminOnly={true}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            {/* 404 Catch-All Route - MUST BE LAST */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
