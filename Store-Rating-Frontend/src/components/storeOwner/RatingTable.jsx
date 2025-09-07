import React from "react";
import RatingStars from "../common/RatingStars";

const RatingTable = ({ ratings = [] }) => {
  if (!ratings.length) {
    return <div className="text-gray-500">No ratings submitted yet.</div>;
  }
  return (
    <table className="min-w-full bg-white border rounded-lg">
      <thead>
        <tr className="bg-gray-50">
          <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Customer</th>
          <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Rating</th>
          <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Comment</th>
        </tr>
      </thead>
      <tbody>
        {ratings.map((rating) => (
          <tr key={rating.id} className="border-t hover:bg-gray-50 transition-colors">
            <td className="px-6 py-4 text-gray-700">{rating.userName || 'Anonymous'}</td>
            <td className="px-6 py-4">
              <RatingStars rating={rating.rating} />
            </td>
            <td className="px-6 py-4 text-gray-600">{rating.comment || 'No comment'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default RatingTable;
