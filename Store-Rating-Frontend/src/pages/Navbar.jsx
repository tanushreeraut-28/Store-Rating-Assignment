import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthProvider";

const Navbar = () => {
  const { isLoggedIn, logout } = useAuth();

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center shadow-md">
      <div className="text-xl font-bold">
        <Link to="/">Rate & Roam</Link>
      </div>
      <div>
        {isLoggedIn ? (
          <button onClick={logout} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded">
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="mr-4 hover:text-blue-300">Login</Link>
            <Link to="/register" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;