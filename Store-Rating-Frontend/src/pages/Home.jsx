import React from "react";
import { FaStore, FaStar, FaChartLine } from "react-icons/fa";
import { motion } from "framer-motion";
import Footer from "../components/common/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-600 to-cyan-400 text-white font-inter overflow-x-hidden">

      {/* Hero Section */}
      <div className="relative flex items-center justify-center py-16 px-4">
        <div className="relative text-center max-w-2xl">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl font-bold mb-4 drop-shadow-lg"
          >
            Welcome to Rate & Roam
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl mb-6 drop-shadow-md"
          >
            Your guide to the best local spots. Share your experience and see what the community thinks!
          </motion.p>
        </div>
      </div>

      {/* Highlights / Quick Stats Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-2xl p-6 flex flex-col items-center text-center shadow-lg hover:scale-105 transition-transform"
        >
          <FaStore className="w-12 h-12 text-white mb-3" />
          <h3 className="text-2xl font-bold">120+</h3>
          <p className="text-white/90 mt-2">Stores Listed</p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 flex flex-col items-center text-center shadow-lg hover:scale-105 transition-transform"
        >
          <FaStar className="w-12 h-12 text-white mb-3" />
          <h3 className="text-2xl font-bold">4.8/5</h3>
          <p className="text-white/90 mt-2">Average Rating</p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-green-400 to-teal-500 rounded-2xl p-6 flex flex-col items-center text-center shadow-lg hover:scale-105 transition-transform"
        >
          <FaChartLine className="w-12 h-12 text-white mb-3" />
          <h3 className="text-2xl font-bold">300+</h3>
          <p className="text-white/90 mt-2">Ratings Submitted</p>
        </motion.div>
      </div>

      {/* How It Works Section */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-4xl font-bold text-center mb-10 drop-shadow-lg">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1 }} className="bg-white/20 backdrop-blur-md rounded-xl p-6 flex flex-col items-center text-center shadow-lg">
            <FaStore className="w-12 h-12 text-blue-400 mb-4" />
            <h3 className="text-2xl font-semibold mb-2">1. Explore</h3>
            <p>Browse a wide variety of local stores, from cafes to boutiques.</p>
          </motion.div>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }} className="bg-white/20 backdrop-blur-md rounded-xl p-6 flex flex-col items-center text-center shadow-lg">
            <FaStar className="w-12 h-12 text-yellow-400 mb-4" />
            <h3 className="text-2xl font-semibold mb-2">2. Rate & Review</h3>
            <p>Share your honest experience and leave a rating to help others.</p>
          </motion.div>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white/20 backdrop-blur-md rounded-xl p-6 flex flex-col items-center text-center shadow-lg">
            <FaChartLine className="w-12 h-12 text-green-400 mb-4" />
            <h3 className="text-2xl font-semibold mb-2">3. Track Progress</h3>
            <p>See your favorite stores improve based on community feedback.</p>
          </motion.div>
        </div>
      </div>

      {/* Map Section */}
      <div className="max-w-6xl mx-auto px-6 mb-10">
        <div className="relative h-96 rounded-xl overflow-hidden shadow-lg">
          <img
            src="/map.jpg"
            alt="Map"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h2 className="text-3xl text-white font-bold drop-shadow-md">Discover Stores Near You</h2>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
