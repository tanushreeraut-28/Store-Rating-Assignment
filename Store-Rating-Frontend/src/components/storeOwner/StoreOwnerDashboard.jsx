import React, { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BuildingStorefrontIcon, StarIcon, UserGroupIcon, ArrowRightIcon } from '@heroicons/react/24/solid';
import RatingTable from "./RatingTable";
import api from "../../api";
import { useAuth } from "../../auth/AuthProvider";

const StoreOwnerDashboard = () => {
  const { user } = useAuth();
  const [storesData, setStoresData] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      try {
        // Fetch stores owned by the current user
        const storesResponse = await api.get('/stores', { params: { ownerId: user.id } });
        const ownedStores = Array.isArray(storesResponse.data) ? storesResponse.data : [];
        setStoresData(ownedStores);

        // Fetch ratings for the owned stores
        if (ownedStores.length > 0) {
          const storeIds = ownedStores.map(s => s.id);
          const ratingsResponse = await api.get('/ratings', { params: { storeId_in: storeIds.join(',') } });
          const ratingsWithDetails = (Array.isArray(ratingsResponse.data) ? ratingsResponse.data : []).map(rating => {
            const store = ownedStores.find(s => s.id === rating.storeId);
            return { ...rating, storeName: store?.name || 'Unknown Store' };
          });
          setRatings(ratingsWithDetails);
        }
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError("Failed to load dashboard data. Please ensure the backend server is running.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const averageRating = useMemo(() => {
    if (storesData.length === 0) return "N/A";
    const ratedStores = storesData.filter(s => s.averageRating != null);
    if (ratedStores.length === 0) return "N/A";
    const totalRating = ratedStores.reduce((acc, s) => acc + (s.averageRating || 0), 0);
    return (totalRating / ratedStores.length).toFixed(1);
  }, [storesData]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-600 to-cyan-400 text-white font-inter p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl sm:text-4xl font-bold drop-shadow-lg mb-2">Store Owner Dashboard</h1>
          <p className="text-white/80 mt-1 sm:text-lg mb-8">Welcome, {user?.name}! Here's an overview of your stores.</p>
        </motion.div>

        {error && (
          <div className="bg-red-800/50 text-red-300 p-4 rounded-lg mb-6 text-center shadow-lg border border-red-700">
            {error}
          </div>
        )}
        {loading && <p className="text-center text-lg text-white/70">Loading your dashboard... ✨</p>}

        {!loading && !error && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <StatCard icon={<BuildingStorefrontIcon className="h-8 w-8 text-cyan-300" />} title="Your Stores" value={storesData.length} />
            <StatCard icon={<UserGroupIcon className="h-8 w-8 text-green-300" />} title="Total Reviews Received" value={ratings.length} />
            <StatCard icon={<StarIcon className="h-8 w-8 text-yellow-300" />} title="Average Store Rating" value={averageRating} />
          </div>

          <motion.div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
            <h2 className="text-xl font-semibold text-white mb-4">Recent Ratings for Your Stores</h2>
            {ratings.length > 0 ? (
              <RatingTable ratings={ratings} />
            ) : (
              <p className="text-white/70 text-center py-8">No ratings have been submitted for your stores yet.</p>
            )}
          </motion.div>
        </>
        )}
      </div>
    </div>
  );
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

export default StoreOwnerDashboard;
