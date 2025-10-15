// src/pages/ActivitiesPage.jsx
import React from "react";
import { FaUserPlus, FaUserMinus, FaFileAlt, FaCalendarAlt, FaClock } from "react-icons/fa";

const iconMap = {
  join: FaUserPlus,
  leave: FaUserMinus,
  document: FaFileAlt,
  event: FaCalendarAlt,
};

const gradientMap = {
  join: "from-green-400 to-green-500",
  leave: "from-red-400 to-red-500",
  document: "from-blue-400 to-blue-500",
  event: "from-purple-400 to-purple-500",
};

const ActivitiesPage = ({ activities }) => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        All Activities
      </h1>

      <div className="grid grid-cols-1 gap-6">
        {activities && activities.length > 0 ? (
          activities.map((activity, index) => {
            const Icon = iconMap[activity.type] || FaClock;
            const gradient = gradientMap[activity.type] || "from-gray-400 to-gray-500";

            return (
              <div
                key={index}
                className="flex flex-col sm:flex-row items-center bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all overflow-hidden border border-gray-100"
              >
                {/* Left Side - Icon */}
                <div
                  className={`w-full sm:w-1/4 flex items-center justify-center p-6 bg-gradient-to-br ${gradient}`}
                >
                  <Icon className="text-white text-5xl" />
                </div>

                {/* Right Side - Content */}
                <div className="w-full sm:w-3/4 p-6 flex flex-col gap-2">
                  <p className="text-gray-900 font-semibold text-lg sm:text-xl">
                    {activity.message}
                  </p>
                  <p className="text-gray-500 text-sm">{activity.user}</p>
                  <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm mt-2">
                    <FaClock />
                    <span>{activity.time}</span>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-gray-400 text-sm text-center">
            No activities available.
          </p>
        )}
      </div>
    </div>
  );
};

export default ActivitiesPage;
