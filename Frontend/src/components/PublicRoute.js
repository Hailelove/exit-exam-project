import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  // If token and user exist, don't let them see Login/Register
  if (token && user) {
    return (
      <Navigate to={user.role === "admin" ? "/admin" : "/courses"} replace />
    );
  }

  return children;
};

export default PublicRoute;
