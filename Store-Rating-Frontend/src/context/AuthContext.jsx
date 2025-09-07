import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../api/api";

const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const id = localStorage.getItem("id"); // optional if backend returns id
    if (token && role) {
      setUser({ role: role.toLowerCase(), id: id ? parseInt(id) : null });
      setIsLoggedIn(true);
    }
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post("/auth/login", { email, password });
      const { token, role, id } = response.data; // backend should return id if possible
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      if (id) localStorage.setItem("id", id);
      const normalizedRole = role.toLowerCase();
      setUser({ role: normalizedRole, id: id || null });
      setIsLoggedIn(true);
      return { role: normalizedRole, id: id || null }; // return user for redirect
    } catch (err) {
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("id");
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => useContext(AuthContext);

export { AuthProvider, useAuth };
