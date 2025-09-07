import React, { useState, useEffect } from "react";
import api from "../../api";
import { useAuth } from "../../auth/AuthProvider";

const RateStoreModal = ({ isOpen, onClose, store }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    const fetchUserRating = async () => {
      if (isOpen && store && user) {
        try {
          const response = await api.get(`/ratings?storeId=${store.id}&userEmail=${user.email}`);
          if (response.data && response.data.length > 0) {
            setRating(response.data[0].rating);
            setComment(response.data[0].comment || "");
          } else {
            setRating(0);
            setComment("");
          }
        } catch (error) {
          console.error("Error fetching user rating", error);
          setRating(0);
          setComment("");
        }
      }
    }
    fetchUserRating();
  }, [store, user, isOpen]);

  if (!isOpen || !store) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user || rating === 0) return;

    try {
      await api.post('/ratings', {
        storeId: store.id,
        userId: user.id,
        userEmail: user.email, // Keep email for easier lookup if needed
        rating: rating,
        comment: comment,
      });
      onClose(true);
    } catch (error) {
      console.error("Failed to submit rating", error);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white p-6 rounded-lg shadow-xl w-96">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Rate {store.name}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex justify-center gap-1">
            {[1,2,3,4,5].map(num => (
              <button
                key={num}
                type="button"
                className={`text-2xl ${num <= rating ? "text-yellow-400" : "text-gray-300"}`}
                onClick={() => setRating(num)}
              >★</button>
            ))}
          </div>
          <div>
            <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-1">Add a comment (optional)</label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-black"
              rows="3"
              placeholder="What did you like or dislike?"
            ></textarea>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-3 py-1 border rounded">Cancel</button>
            <button type="submit" className="px-3 py-1 bg-indigo-600 text-white rounded">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RateStoreModal;
