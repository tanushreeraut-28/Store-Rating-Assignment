import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

const StoreRatingsPage = () => {
  const { id } = useParams();
  const [store, setStore] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [storeRes, ratingsRes] = await Promise.all([
          api.get(`/stores/${id}`),
          api.get(`/ratings?storeId=${id}`)
        ]);
        setStore(storeRes.data);
        setRatings(Array.isArray(ratingsRes.data) ? ratingsRes.data : []);
      } catch (err) {
        setError("Failed to load store ratings.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;
  if (!store) return <div className="p-6">Store not found</div>;

  const average = ratings.length
    ? (ratings.reduce((s, r) => s + r.rating, 0) / ratings.length).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen p-6 bg-gray-100 font-inter">
      <h1 className="text-3xl font-bold mb-4 text-gray-800">{store.name} Ratings</h1>
      <p className="mb-6 text-gray-700">Average Rating: <strong>{average}</strong> ({ratings.length} ratings)</p>

      <div className="bg-white p-4 rounded-lg shadow">
        {ratings.length ? (
          <ul className="space-y-2">
            {ratings.map((r) => (
              <li key={r.id} className="flex justify-between">
                <span>{r.userEmail}</span>
                <span>{r.rating} ★</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No ratings yet.</p>
        )}
      </div>
    </div>
  );
};

export default StoreRatingsPage;
