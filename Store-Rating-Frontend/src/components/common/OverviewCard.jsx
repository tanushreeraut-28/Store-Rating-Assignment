import React from "react";

const OverviewCard = ({ title, value, icon }) => {
  return (
    <div className="flex items-center justify-between p-6 bg-white rounded-xl shadow-lg">
      <div>
        <h3 className="text-lg font-semibold text-gray-600">{title}</h3>
        <p className="mt-2 text-3xl font-bold text-gray-800">{value}</p>
      </div>
      <div className="text-3xl">{icon}</div>
    </div>
  );
};

export default OverviewCard;
