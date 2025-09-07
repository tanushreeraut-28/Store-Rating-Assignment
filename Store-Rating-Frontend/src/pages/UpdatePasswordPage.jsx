import React, { useState } from 'react';
import { useAuth } from '../auth/AuthProvider.jsx';
import api from '../api.js';
import { motion } from 'framer-motion';
import { LockClosedIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/24/solid';

const UpdatePasswordPage = () => {
  const { updatePassword } = useAuth();
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword !== confirmPassword) {
      setError("New passwords don't match.");
      return;
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setLoading(true);
    try {
      await updatePassword({
        oldPassword,
        newPassword,
      });
      setSuccess('Password updated successfully!');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.message || 'Failed to update password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-indigo-600 to-cyan-400 text-white font-inter">
      <motion.div
        className="p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg w-full max-w-md border border-white/20"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col items-center mb-6">
          <div className="p-4 bg-white/20 rounded-full mb-4">
            <LockClosedIcon className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-center drop-shadow-md">Update Your Password</h2>
          <p className="text-white/80 mt-2 text-center">Keep your account secure with a new, strong password.</p>
        </div>

        {success && (
          <motion.p
            className="text-center mb-4 p-3 rounded-lg bg-green-500/30 text-green-200 font-medium border border-green-400/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {success}
          </motion.p>
        )}
        {error && (
          <motion.p
            className="text-center mb-4 p-3 rounded-lg bg-red-500/30 text-red-200 font-medium border border-red-400/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-medium text-white/80">Current Password</label>
            <input type="password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} placeholder="Enter your current password" required className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-300 transition-colors" />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-white/80">New Password</label>
            <div className="relative">
              <input type={showPassword ? "text" : "password"} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Must be at least 8 characters" required className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-300 transition-colors" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-white/70 hover:text-white">
                {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-white/80">Confirm New Password</label>
            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter your new password" required className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-300 transition-colors" />
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-2 bg-white text-indigo-600 rounded-full font-bold shadow-lg transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
          >
            {loading ? 'Updating...' : 'Update Password'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default UpdatePasswordPage;