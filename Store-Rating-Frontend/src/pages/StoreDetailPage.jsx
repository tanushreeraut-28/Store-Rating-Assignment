import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import RateStoreModal from "../components/normalUser/RateStoreModal";
import api from "../api";

const StoreDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isRatingModalOpen, setRatingModalOpen] = useState(false);

  useEffect(() => {
    const fetchStore = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/stores/${id}`);
        setStore(response.data);
      } catch (err) {
        setError("Could not fetch store details.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStore();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen p-6 bg-gradient-to-b from-indigo-600 to-cyan-400 text-white font-inter flex items-center justify-center">
        <p className="text-xl">Loading store...</p>
      </div>
    );
  }

  if (!store) {
    return (
      <div className="min-h-screen p-6 bg-gradient-to-b from-indigo-600 to-cyan-400 text-white font-inter flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 drop-shadow-lg">Store Not Found</h1>
          <p className="text-lg mb-6">The store you are looking for does not exist.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/browse-stores")}
            className="px-6 py-3 text-indigo-600 bg-white rounded-full font-bold shadow-lg hover:bg-gray-200 transition-colors"
          >
            Back to Browse Stores
          </motion.button>
        </div>
      </div>
    );
  }

  const handleRateStore = () => setRatingModalOpen(true);
  const handleCloseModal = () => setRatingModalOpen(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-600 to-cyan-400 text-white font-inter flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-4xl w-full flex flex-col lg:flex-row rounded-3xl overflow-hidden shadow-2xl bg-white/20 backdrop-blur-md">
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
        >
            <img
              src={store.image}
              alt={store.name}
              className="w-full h-full object-cover rounded-t-3xl lg:rounded-l-3xl lg:rounded-tr-none"
            />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 p-6 sm:p-8 flex flex-col justify-center text-center lg:text-left"
        >
          <h1 className="text-4xl font-bold mb-2 drop-shadow-lg">{store.name}</h1>
          <p className="text-white/80 mb-4">{store.description}</p>
          
          <div className="text-left mt-4 space-y-2">
            <h3 className="text-xl font-semibold mb-2 drop-shadow-lg">Details</h3>
            <p className="flex items-start space-x-2">
              <span className="text-white/80">Address:</span>
              <span className="font-medium">{store.address}</span>
            </p>
            <p className="flex items-start space-x-2">
              <span className="text-white/80">Hours:</span>
              <span className="font-medium">{store.hours || 'Not available'}</span>
            </p>
            <p className="flex items-start space-x-2">
              <span className="text-white/80">Phone:</span>
              <span className="font-medium">{store.phone || 'Not available'}</span>
            </p>
            <p className="flex items-start space-x-2">
              <span className="text-white/80">Website:</span>
              <a href={store.website} target="_blank" rel="noopener noreferrer" className="font-medium text-white/90 hover:underline">
                {store.website || 'Not available'}
              </a>
            </p>
            <p className="flex items-start space-x-2">
              <span className="text-white/80">Average Rating:</span>
              <span className="font-medium">{store.averageRating?.toFixed(1) || "N/A"}</span>
            </p>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRateStore}
              className="w-full sm:w-auto py-3 px-6 text-indigo-600 bg-white rounded-full font-bold shadow-lg hover:bg-gray-200 transition-colors"
            >
              Rate Store
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/browse-stores")}
              className="w-full sm:w-auto py-3 px-6 text-white border border-white rounded-full font-bold shadow-lg hover:bg-white hover:text-indigo-600 transition-colors"
            >
              Back to Browse
            </motion.button>
          </div>
        </motion.div>
      </div>

      <RateStoreModal
        isOpen={isRatingModalOpen}
        onClose={handleCloseModal}
        store={store}
      />
    </div>
  );
};

export default StoreDetailPage;
