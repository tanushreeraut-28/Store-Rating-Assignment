import React from "react";

const UserTable = ({ users = [], onEditUser, onDeleteUser }) => {
  if (!users.length) {
    return <div className="text-gray-500">No users available.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Email
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Address
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Role
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {users.map((u) => (
            <tr key={u.email}>
              <td className="px-6 py-4 text-sm text-gray-700">{String(u.name)}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{String(u.email)}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{String(u.address)}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{String(u.role)}</td>
              <td className="px-6 py-4 text-sm text-gray-700 flex gap-2">
                <button
                  onClick={() => onEditUser(u)}
                  className="px-2 py-1 bg-blue-600 text-white rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDeleteUser(u.email)}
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

export default UserTable;
