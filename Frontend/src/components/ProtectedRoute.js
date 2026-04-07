import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const token = localStorage.getItem("token");
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  // 1. Strict Check: No token or no user data? Go to login.
  if (!token || !user) {
    localStorage.clear(); // Clear any partial data
    return <Navigate to="/login" replace />;
  }

  // 2. Admin restriction
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/courses" replace />;
  }

  // // 1. If not logged in at all, always go to login
  // if (!user) {
  //   return <Navigate to="/login" replace />;
  // }

  // // 2. If the page is restricted to Admin only, but the user is a Student
  // if (adminOnly && user.role !== "admin") {
  //   // Redirect students to their course list instead of the login page
  //   return <Navigate to="/courses" replace />;
  // }

  // 3. Otherwise, they are allowed to see the children (CourseList or QuizPage)
  return children;
};

export default ProtectedRoute;
