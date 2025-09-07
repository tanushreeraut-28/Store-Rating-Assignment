import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { UserGroupIcon, BuildingStorefrontIcon, StarIcon } from '@heroicons/react/24/solid';
import api from "../../api";
import UserManagement from "./UserManagement";
import StoreManagement from "./StoreManagement";
import AddUserModal from "./AddUserModal";
import AddStoreModal from "./AddStoreModal";
import { useAuth } from "../../auth/AuthProvider";

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAddUserModalOpen, setAddUserModalOpen] = useState(false);
  const [isAddStoreModalOpen, setAddStoreModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0); // Used to trigger re-fetch

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const [users, stores, ratings] = await Promise.all([
          api.get("/users"),
          api.get("/stores"),
          api.get("/ratings"),
        ]);
        setStats({ users: users.data.length, stores: stores.data.length, ratings: ratings.data.length });
      } catch (err) {
        console.error("Failed to fetch stats:", err);
        setError("Could not load dashboard statistics. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [refreshKey]);

  const handleUserAdded = () => {
    setAddUserModalOpen(false);
    setRefreshKey(prev => prev + 1); // Trigger a refresh of stats and user list
  };

  const handleStoreAdded = () => {
    setAddStoreModalOpen(false);
    setRefreshKey(prev => prev + 1); // Trigger a refresh of stats and store list
  };

  const StatCard = ({ icon, title, value }) => (
    <motion.div
      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 flex flex-col justify-between hover:bg-white/20 transition-all duration-300 shadow-lg border border-white/20"
      whileHover={{ y: -5 }}
    >
      <div className="flex items-center justify-between">
        <div className="p-3 bg-white/20 rounded-full">
          {icon}
        </div>
        <p className="text-4xl font-bold text-white drop-shadow-md">{value}</p>
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-semibold text-white truncate">{title}</h3>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-600 to-cyan-400 text-white font-inter p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl sm:text-4xl font-bold drop-shadow-lg mb-2">Admin Dashboard</h1>
          <p className="text-white/80 mt-1 sm:text-lg mb-8">Welcome, {user?.name}! Manage users, stores, and ratings.</p>
        </motion.div>

        {error && (
          <div className="bg-red-800/50 text-red-300 p-4 rounded-lg mb-6 text-center shadow-lg border border-red-700">
            {error}
          </div>
        )}
        {loading && <p className="text-center text-lg text-white/70">Loading dashboard... ✨</p>}

        {!loading && !error && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <StatCard icon={<UserGroupIcon className="h-8 w-8 text-cyan-300" />} title="Total Users" value={stats.users} />
              <StatCard icon={<BuildingStorefrontIcon className="h-8 w-8 text-green-300" />} title="Total Stores" value={stats.stores} />
              <StatCard icon={<StarIcon className="h-8 w-8 text-yellow-300" />} title="Total Ratings" value={stats.ratings} />
            </div>

            <motion.div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20 mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
              <h2 className="text-xl font-semibold text-white mb-4">User Management</h2>
              <UserManagement key={`users-${refreshKey}`} />
            </motion.div>

            <motion.div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
              <h2 className="text-xl font-semibold text-white mb-4">Store Management</h2>
              <StoreManagement key={`stores-${refreshKey}`} />
            </motion.div>
          </>
        )}

        <AddUserModal isOpen={isAddUserModalOpen} onClose={() => setAddUserModalOpen(false)} onUserAdded={handleUserAdded} />
        <AddStoreModal isOpen={isAddStoreModalOpen} onClose={() => setAddStoreModalOpen(false)} onStoreAdded={handleStoreAdded} />
      </div>
    </div>
  );
};

export default AdminDashboard;
