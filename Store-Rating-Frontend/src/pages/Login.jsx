import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../auth/AuthProvider";

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const loggedInUser = await login(email, password);
      if (loggedInUser) {
        const role = loggedInUser.role.toLowerCase();
        if (role === "admin") {
          navigate("/admin/dashboard");
        } else if (role === "store owner") {
          navigate("/store-owner/dashboard");
        } else {
          navigate("/dashboard");
        }
      } else {
        setError("Invalid email or password.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-600 to-cyan-400 text-white font-inter flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      <div className="max-w-4xl w-full flex flex-col lg:flex-row rounded-3xl shadow-2xl">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:block lg:w-1/2"
        >
          <img src="/login.jpg" alt="Login illustration" className="w-full h-full object-cover" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 p-6 sm:p-8 bg-white/20 backdrop-blur-md rounded-2xl flex flex-col justify-center"
        >
          <div className="flex justify-center mb-1">
            <img src="https://placehold.co/100x100/ffffff/5243aa?text=R%26R" alt="App Logo" className="rounded-full shadow-lg" />
          </div>
          <h2 className="mb-1 text-3xl font-bold text-center">Welcome Back!</h2>
          <p className="mb-2 text-center text-white/80">Sign in to continue your journey with Rate & Roam.</p>
          {error && <div className="text-red-300 mb-2 text-center bg-red-900/50 p-2 rounded-lg">{error}</div>}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium text-white/80">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full px-4 py-2 rounded-full bg-white/10 text-white focus:outline-none" placeholder="you@example.com" required />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-white/80">Password</label>
              <div className="relative">
                <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? "text" : "password"} className="w-full px-4 py-2 rounded-full bg-white/10 text-white focus:outline-none" placeholder="Enter your password" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2 text-sm text-white/80">{showPassword ? "Hide" : "Show"}</button>
              </div>
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full py-3 text-indigo-600 bg-white rounded-full font-bold shadow-lg">
              Login
            </motion.button>
            <p className="mt-2 text-sm text-center text-white/80">
              Don't have an account? <Link to="/register" className="text-white font-semibold hover:underline">Register here</Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;