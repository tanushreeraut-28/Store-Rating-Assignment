import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthProvider";

const Navbar = () => {
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getDashboardPath = () => {
    if (!user) return "/";
    switch (user.role) {
      case "admin":
        return "/admin/dashboard";
      case "store owner":
        return "/store-owner/dashboard";
      case "normal user":
        return "/dashboard";
      default:
        return "/";
    }
  };

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <NavLink to="/" className="text-xl font-bold text-indigo-600">
        StoreRater
      </NavLink>
      <div className="flex items-center gap-4">
        {isLoggedIn ? (
          <>
            <NavLink to={getDashboardPath()} className="text-gray-600 hover:text-indigo-600">Dashboard</NavLink>
            <NavLink to="/browse-stores" className="text-gray-600 hover:text-indigo-600">Browse Stores</NavLink>
            <NavLink to="/settings" className="text-gray-600 hover:text-indigo-600">Settings</NavLink>
            <span className="text-gray-700">Welcome, {user.name}</span>
            <button onClick={handleLogout} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="text-gray-600 hover:text-indigo-600">Login</NavLink>
            <NavLink to="/register" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
              Register
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;