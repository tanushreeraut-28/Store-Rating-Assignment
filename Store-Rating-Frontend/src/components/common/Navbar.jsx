import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { useAuth } from "../../auth/AuthProvider.jsx";

const Navbar = () => {
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();

  const getDashboardPath = () => {
    if (!user) return "/dashboard";
    switch (user.role) {
      case "admin":
        return "/admin/dashboard";
      case "store owner":
        return "/store-owner/dashboard";
      default:
        return "/dashboard";
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const activeLinkStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    color: "#FFFFFF",
  };

  return (
    <nav className="bg-gray-800 text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <img src="/rating-logo.jpg" alt="StoreRater Logo" className="h-10 w-10 rounded-full" />
          <span className="text-2xl font-bold tracking-wider text-white">
            Rate & Roam
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700/50 transition-all duration-300">
              Home
            </NavLink>
            {isLoggedIn && (
              <>
                <NavLink to={getDashboardPath()} style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700/50 transition-all duration-300">
                  Dashboard
                </NavLink>
                <NavLink to="/browse-stores" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700/50 transition-all duration-300">
                  Browse Stores
                </NavLink>
                <NavLink to="/settings" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700/50 transition-all duration-300">
                  Settings
                </NavLink>
              </>
            )}
          </div>

          <div className="flex items-center gap-4 ml-4">
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <FaUserCircle className="text-xl text-gray-400" />
                <div className="text-sm">
                  <div className="font-medium text-white">{user.name}</div>
                  <div className="text-xs text-gray-400 capitalize">{user.role}</div>
                </div>
                <button onClick={handleLogout} className="ml-2 px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 transition-all duration-300 shadow-md">
                  Logout
                </button>
              </div>
            ) : (
              <>
                <NavLink to="/login" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700/50 transition-all duration-300">
                  Login
                </NavLink>
                <NavLink to="/register" className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 transition-all duration-300 shadow-md">
                  Register
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;