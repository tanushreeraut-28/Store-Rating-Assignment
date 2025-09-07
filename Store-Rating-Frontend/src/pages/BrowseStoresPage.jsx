import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import RateStoreModal from "../components/normalUser/RateStoreModal";
import api from "../api";
import { useAuth } from "../auth/AuthProvider";

const BrowseStoresPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedStore, setSelectedStore] = useState(null);
  const [queryName, setQueryName] = useState("");
  const [queryAddress, setQueryAddress] = useState("");

  const fetchData = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      setError('');
      const [storesRes, ratingsRes] = await Promise.all([
        api.get('/stores', { params }),
        user
          ? api.get('/ratings', { params: { userEmail: user.email } })
          : Promise.resolve({ data: [] }),
      ]);
      setStores(Array.isArray(storesRes.data) ? storesRes.data : []);
      setRatings(Array.isArray(ratingsRes.data) ? ratingsRes.data : []);
    } catch (err) {
      setError("Failed to load stores. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user]);
  
  useEffect(() => {
    const searchParams = {};
    if (queryName) searchParams.name = queryName;
    if (queryAddress) searchParams.address = queryAddress;

    fetchData(searchParams);
  }, [user, queryName, queryAddress]);

  const userRatingForStore = (storeId) => {
    if (!user) return null;
    const r = ratings.find((x) => x.storeId === storeId);
    return r ? r.rating : null;
  };

  const handleViewDetails = (id) => { navigate(`/stores/${id}`); };
  const handleRateStore = (store) => { setSelectedStore(store); };
  const onCloseModal = (didSubmit) => {
    setSelectedStore(null);
    if (didSubmit) {
      // Refetch data to show the updated rating
      fetchData({ name: queryName, address: queryAddress });
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100 font-inter">
      <h1 className="mb-4 text-3xl font-bold text-gray-800">Browse Stores</h1>
      <div className="flex gap-3 mb-6">
        <input value={queryName} onChange={(e) => setQueryName(e.target.value)} placeholder="Search by name" className="px-4 py-2 border rounded w-1/3" />
        <input value={queryAddress} onChange={(e) => setQueryAddress(e.target.value)} placeholder="Search by address" className="px-4 py-2 border rounded w-1/3" />
      </div>
      {loading && <p>Loading stores...</p>}
      {error && <p className="text-red-500">{error}</p>}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stores.map((store) => (
          <div key={store.id} className="p-4 bg-white rounded-lg shadow hover:shadow-lg">
            <img src={store.image} alt={store.name} className="w-full h-48 object-cover rounded" onError={(e) => { e.target.onerror=null; e.target.src="https://placehold.co/400x300/e2e8f0/gray?text=Image+Not+Found"; }} />
            <h2 className="mt-4 text-xl font-semibold text-gray-800">{store.name}</h2>
            <p className="mt-1 text-sm text-gray-500">{store.address}</p>
            <p className="mt-2 text-gray-600 h-12 overflow-hidden">{store.description}</p>
            <div className="mt-3 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Avg Rating: <strong className="text-gray-800">{store.averageRating?.toFixed(1) || "N/A"}</strong></p>
                <p className="text-sm text-gray-500">Your Rating: <strong className="text-gray-800">{userRatingForStore(store.id) ?? "—"}</strong></p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleViewDetails(store.id)} className="px-3 py-1 border rounded">View</button>
                <button onClick={() => handleRateStore(store)} className="px-3 py-1 bg-indigo-600 text-white rounded">Rate</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <RateStoreModal isOpen={!!selectedStore} onClose={onCloseModal} store={selectedStore} />
    </div>
  );
};

export default BrowseStoresPage;
