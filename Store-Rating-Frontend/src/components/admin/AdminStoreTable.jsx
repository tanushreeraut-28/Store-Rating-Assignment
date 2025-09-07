import React from "react";
import RatingStars from "../common/RatingStars";

const AdminStoreTable = ({ stores = [], onEditStore, onDeleteStore }) => {
  if (!stores.length) {
    return <div className="text-gray-500">No stores available.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Address</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {stores.map((store) => (
            <tr key={store.id}>
              <td className="px-6 py-4 text-sm text-gray-700">{store.name}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{store.email || "—"}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{store.address || "—"}</td>
              <td className="px-6 py-4 text-sm text-gray-700">
                <RatingStars rating={store.averageRating || 0} />
              </td>
              <td className="px-6 py-4 text-sm text-gray-700 flex gap-2">
                <button
                  onClick={() => onEditStore(store)}
                  className="px-2 py-1 bg-blue-600 text-white rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDeleteStore(store.id)}
                  className="px-2 py-1 bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminStoreTable;
