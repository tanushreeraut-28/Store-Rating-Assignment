import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isLoggedIn, user } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // normalize role
  const role = user?.role?.toString().toLowerCase();

  if (allowedRoles && !allowedRoles.map(r => r.toLowerCase()).includes(role)) {
    // redirect based on actual role
    switch (role) {
      case "admin":
        return <Navigate to="/admin/dashboard" replace />;
      case "store owner":
        return <Navigate to="/store-owner/dashboard" replace />;
      case "normal user":
        return <Navigate to="/dashboard" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
