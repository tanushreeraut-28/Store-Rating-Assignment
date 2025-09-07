import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from "../../auth/AuthProvider";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { StarIcon, BuildingStorefrontIcon, ArrowRightIcon, PencilSquareIcon, ChartBarIcon, ClockIcon, UserCircleIcon, CheckCircleIcon } from '@heroicons/react/24/solid';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from "../../api";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);
 
const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [ratings, setRatings] = useState([]);
  const [stats, setStats] = useState({ totalRatings: 0, reviewedStores: 0, averageRating: "0.0" });
  const [featuredStores, setFeaturedStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserRatings = async () => {
      if (!user) return;
      try {
        setLoading(true);
        const ratingsResponse = await api.get('/ratings', { params: { userEmail: user.email } });
        const ratingsData = Array.isArray(ratingsResponse.data) ? ratingsResponse.data : [];

        const storesResponse = await api.get(`/stores`);
        const allStores = Array.isArray(storesResponse.data) ? storesResponse.data : [];
        setFeaturedStores(allStores.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0)).slice(0, 3));

        if (ratingsData.length > 0) {
          const storeIds = [...new Set(ratingsData.map(r => r.storeId))];

          const ratingsWithStoreInfo = ratingsData.map(rating => {
            const store = allStores.find(s => s.id === rating.storeId);
            return { ...rating, storeName: store ? store.name : 'Unknown Store' };
          });
          setRatings(ratingsWithStoreInfo.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));

          const totalRatings = ratingsData.length;
          const averageRating = totalRatings > 0 ? ratingsData.reduce((acc, r) => acc + r.rating, 0) / totalRatings : 0;

          setStats({
            totalRatings,
            reviewedStores: storeIds.length,
            averageRating: averageRating.toFixed(1),
          });
        } else {
          // User has no ratings, fetch featured stores separately
          setRatings([]);
        }
      } catch (err) {
        console.error("Failed to fetch user ratings:", err);
        setError("Could not load your ratings. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchUserRatings();
  }, [user]);

  const chartData = useMemo(() => ({
    labels: ratings.slice(0, 6).map(r => r.storeName),
    datasets: [
      {
        label: 'Your Recent Ratings',
        data: ratings.slice(0, 6).map(r => r.rating),
        backgroundColor: 'rgba(79, 70, 229, 0.8)',
        borderColor: 'rgba(79, 70, 229, 1)',
        borderWidth: 1,
        borderRadius: 5,
      },
    ],
  }), [ratings]);

  const chartOptions = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Your Recent Rating Activity', font: { size: 18, weight: 'bold' }, color: '#fff' },
    },
    scales: {
      y: { beginAtZero: true, max: 5, ticks: { color: '#9ca3af' }, grid: { color: 'rgba(255, 255, 255, 0.1)' } },
      x: { ticks: { color: '#9ca3af' }, grid: { color: 'rgba(255, 255, 255, 0.1)' } }
    },
  };

  const StatCard = ({ icon, title, value, link, linkText }) => (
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
        {link && (
          <Link to={link} className="text-sm text-cyan-300 hover:text-cyan-200 flex items-center gap-1 mt-1 transition-colors">
            {linkText} <ArrowRightIcon className="w-3 h-3" />
          </Link>
        )}
      </div>
    </motion.div>
  );

  const SkeletonCard = () => (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="p-3 bg-white/20 rounded-full h-14 w-14"></div>
        <div className="h-10 w-16 bg-white/20 rounded-md"></div>
      </div>
      <div className="mt-4">
        <div className="h-6 w-3/4 bg-white/20 rounded-md"></div>
        <div className="h-4 w-1/2 bg-white/20 rounded-md mt-2"></div>
      </div>
    </div>
  );

  const SkeletonList = () => (
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg animate-pulse">
          <div className="w-12 h-12 rounded-lg bg-white/20"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 w-3/4 bg-white/20 rounded"></div>
            <div className="h-3 w-1/2 bg-white/20 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-600 to-cyan-400 text-white font-inter p-4 sm:p-6 lg:p-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"><SkeletonCard /><SkeletonCard /><SkeletonCard /></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8"><div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg h-96 border border-white/20 animate-pulse"></div><div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20"><SkeletonList /></div></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-600 to-cyan-400 text-white font-inter p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          className="mb-8 p-6 rounded-3xl bg-white/10 backdrop-blur-md shadow-lg border border-white/20"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center space-x-4">
            <UserCircleIcon className="h-16 w-16 text-white/90" />
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold drop-shadow-lg">Welcome Back, {user?.name || 'User'}! 👋</h1>
              <p className="text-white/80 mt-1 sm:text-lg">Your personal hub for tracking reviews, discovering new places, and contributing to the community.</p>
            </div>
          </div>
        </motion.div>

        {error ? <p className="text-red-300 bg-red-800/50 p-4 rounded-lg text-center border border-red-700">{error}</p> : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <StatCard icon={<StarIcon className="h-8 w-8 text-yellow-300 drop-shadow-md" />} title="Total Ratings Given" value={stats.totalRatings} />
              <StatCard icon={<BuildingStorefrontIcon className="h-8 w-8 text-green-300 drop-shadow-md" />} title="Stores Reviewed" value={stats.reviewedStores} link="/browse-stores" linkText="Browse stores" />
              <StatCard icon={<ChartBarIcon className="h-8 w-8 text-cyan-300 drop-shadow-md" />} title="Average Rating" value={stats.averageRating} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg h-96 border border-white/20" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
                <div className="h-full flex flex-col">
                  <h3 className="text-xl font-semibold text-white mb-4">Your Rating Journey</h3>
                  <div className="flex-1 min-h-0">
                    {ratings.length > 0 ? <Bar options={chartOptions} data={chartData} /> : (
                      <div className="flex flex-col items-center justify-center h-full text-center text-white/70 p-4">
                        <ChartBarIcon className="h-16 w-16 text-white/30 mb-4" />
                        <h4 className="font-bold text-lg text-white">No Ratings Yet</h4>
                        <p className="max-w-xs">Your rating activity will appear here once you've reviewed a few stores.</p>
                        <button onClick={() => navigate('/browse-stores')} className="mt-4 px-4 py-2 bg-white/20 rounded-full text-sm font-semibold hover:bg-white/30 transition-colors">
                          Rate a Store
                        </button>
                      </div>)}
                  </div>
                </div>
              </motion.div>

              <motion.div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.5 }}>
                <h3 className="text-xl font-semibold text-white mb-4">Top-Rated Discoveries</h3>
                <p className="text-white/70 mb-4">Check out these highly-rated places from the community!</p>
                <ul className="space-y-4">
                  {featuredStores.length > 0 ? (
                    featuredStores.map(store => (
                      <motion.li
                        key={store.id}
                        className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                        whileHover={{ scale: 1.02, x: 4 }}
                        onClick={() => navigate(`/stores/${store.id}`)}
                      >
                        <div className="flex items-center space-x-3">
                          <img src={store.image || 'https://via.placeholder.com/150'} alt={store.name} className="w-12 h-12 rounded-lg object-cover border border-white/20" />
                          <div>
                            <p className="font-medium text-white truncate">{store.name}</p>
                            <p className="text-sm text-white/70">{store.category || 'General'}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-yellow-400">
                          <StarIcon className="h-5 w-5" />
                          <span className="font-bold">{store.averageRating?.toFixed(1) || 'New'}</span>
                        </div>
                      </motion.li>
                    ))
                  ) : (
                    <p className="text-white/70 text-center py-8">No featured stores available right now. Stay tuned! 👀</p>
                  )}
                </ul>
              </motion.div>
            </div>

            <motion.div className="mt-8 bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5 }}>
              <h3 className="text-xl font-semibold text-white mb-4">Your Recent Contributions</h3>
              <ul className="space-y-4">
                {ratings.length > 0 ? (
                  ratings.slice(0, 3).map(review => (
                    <motion.li
                      key={review.id}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                      whileHover={{ scale: 1.01 }}
                    >
                      <div className="flex items-center space-x-4 mb-3 sm:mb-0">
                        <div className="flex-shrink-0 bg-indigo-500/50 rounded-full p-3">
                          <CheckCircleIcon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-white truncate">{review.storeName}</p>
                          <p className="text-sm text-white/70 mt-1">{review.comment || 'No comment provided'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 ml-auto sm:ml-0">
                        <div className="flex items-center">
                          {[...Array(review.rating)].map((_, i) => <StarIcon key={i} className="h-5 w-5 text-yellow-400" />)}
                          {[...Array(5 - review.rating)].map((_, i) => <StarIcon key={i} className="h-5 w-5 text-white/30" />)}
                        </div>
                        <div className="text-right text-sm text-white/60 flex items-center gap-1">
                          <ClockIcon className="h-4 w-4" />
                          <span>{new Date(review.createdAt || Date.now()).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </motion.li>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center text-white/70 p-4">
                    <PencilSquareIcon className="h-16 w-16 text-white/30 mb-4" />
                    <h4 className="font-bold text-lg text-white">No Reviews to Show</h4>
                    <p className="max-w-xs">When you write a review, it will show up right here. Get started and share your experience!</p>
                    <button onClick={() => navigate('/browse-stores')} className="mt-4 px-4 py-2 bg-white/20 rounded-full text-sm font-semibold hover:bg-white/30 transition-colors">
                      Write Your First Review
                    </button>
                  </div>
                )}
              </ul>
              <motion.button
                onClick={() => navigate('/browse-stores')}
                className="w-full mt-6 py-3 bg-white text-indigo-600 rounded-full font-bold shadow-lg flex items-center justify-center gap-2 transition-transform"
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              >
                <PencilSquareIcon className="h-5 w-5" />
                Write a New Review
              </motion.button>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;