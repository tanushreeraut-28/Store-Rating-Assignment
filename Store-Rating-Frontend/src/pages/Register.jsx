import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../auth/AuthProvider";

const Register = () => {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("normal user");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const validate = () => {
    if (name.trim().length < 20 || name.trim().length > 60) return "Name must be between 20 and 60 characters.";
    if (address.length > 400) return "Address must be 400 characters or fewer.";
    if (password.length < 8 || password.length > 16) return "Password must be 8 to 16 characters.";
    if (!/[A-Z]/.test(password)) return "Password must include at least one uppercase letter.";
    if (!/[!@#$%^&*()_\-+\[\]{};':\"\\|,.<>/?]/.test(password)) return "Password must include at least one special character.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email address.";
    return "";
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    try {
      const registered = await register({
        name: name.trim(),
        email: email.trim(),
        password,
        address: address.trim(),
        role
      });
      const finalRole = registered?.role || role;
      if (finalRole === "admin") navigate("/admin/dashboard");
      else if (finalRole === "store_owner" || finalRole === "store owner") navigate("/store-owner/dashboard");
      else navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Registration failed");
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
          <img src="/register.jpg" alt="Register" className="w-full h-full object-cover" />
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
          <h2 className="mb-1 text-3xl font-bold text-center">Register</h2>
          <p className="mb-2 text-center text-white/80">Join our community and start rating stores!</p>
          {error && <div className="text-red-300 mb-2 text-center">{error}</div>}
          <form onSubmit={handleRegister} className="space-y-3">
            <div>
              <label className="block mb-1 text-sm font-medium text-white/80">Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} type="text" className="w-full px-4 py-2 rounded-full bg-white/10 text-white focus:outline-none" placeholder="Enter your full name (3-60 chars)" required />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-white/80">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full px-4 py-2 rounded-full bg-white/10 text-white focus:outline-none" placeholder="you@example.com" required />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-white/80">Address</label>
              <textarea value={address} onChange={(e) => setAddress(e.target.value)} className="w-full px-4 py-2 rounded-xl bg-white/10 text-white focus:outline-none" placeholder="Your address (optional, max 400 chars)" maxLength={400} />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-white/80">Password</label>
              <div className="relative">
                <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? "text" : "password"} className="w-full px-4 py-2 rounded-full bg-white/10 text-white focus:outline-none" placeholder="8-16 chars, include uppercase and special char" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2 text-sm text-white/80">{showPassword ? "Hide" : "Show"}</button>
              </div>
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-white/80">Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-4 py-2 rounded-full bg-white/80 text-black focus:outline-none">
                <option value="normal user">Normal User</option>
                <option value="store owner">Store Owner</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full py-3 text-indigo-600 bg-white rounded-full font-bold shadow-lg">Register</motion.button>
            <p className="mt-2 text-sm text-center text-white/80">
              Already have an account? <a href="/login" className="text-white font-semibold hover:underline">Login here</a>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
export default Register;
