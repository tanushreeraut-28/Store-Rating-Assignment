import React, { useEffect, useState } from "react";
import RatingStars from "../common/RatingStars";
import api from "../api";

const StoreList = ({ openRatingModal }) => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const res = await api.get("/stores"); // GET /stores from backend
        setStores(res.data);
      } catch (err) {
        console.error("Error fetching stores:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStores();
  }, []);

  if (loading) return <p className="p-6 text-gray-700">Loading stores...</p>;

  return (
    <div className="p-6">
      <h2 className="mb-6 text-3xl font-bold text-gray-800">Browse Stores</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stores.map((store) => (
          <div key={store.store_id} className="p-6 bg-white rounded-lg shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-gray-800">{store.name}</h3>
              <RatingStars rating={Math.round(store.average_rating)} />
            </div>
            <p className="text-gray-600">{store.description}</p>
            <button
              onClick={() => openRatingModal(store)}
              className="mt-4 px-4 py-2 text-sm text-white bg-blue-500 rounded-lg shadow-sm hover:bg-blue-600 transition-colors"
            >
              Rate this Store
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoreList;
