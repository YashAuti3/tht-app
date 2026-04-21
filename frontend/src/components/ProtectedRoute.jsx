import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, requiredRole }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const loginPathByRole = {
    user: "/user-login",
    vendor: "/vendor-login",
    driver: "/driver-login",
    admin: "/admin-login"
  };

  if (!token) {
    return <Navigate to={loginPathByRole[requiredRole] || "/user-login"} replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
