import React from "react";
import { FaUsers, FaUserCheck, FaClipboardList, FaBriefcase } from "react-icons/fa";

const statsData = [
  { title: "Total Employees", count: 120, icon: FaUsers, bgColor: "from-blue-400 to-blue-500", shadow: "shadow-blue-300" },
  { title: "Active Employees", count: 95, icon: FaUserCheck, bgColor: "from-green-400 to-green-500", shadow: "shadow-green-300" },
  { title: "Pending Leaves", count: 7, icon: FaClipboardList, bgColor: "from-yellow-400 to-yellow-500", shadow: "shadow-yellow-300" },
  { title: "Open Jobs", count: 4, icon: FaBriefcase, bgColor: "from-purple-400 to-purple-500", shadow: "shadow-purple-300" },
];

const StatsCard = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
      {statsData.map((item, index) => {
        const Icon = item.icon;
        return (
          <div
            key={index}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-br ${item.bgColor} text-white shadow-lg hover:shadow-2xl transition-all h-40 sm:h-44`}
          >
            <div className="text-4xl sm:text-5xl mb-3">
              <Icon />
            </div>
            <p className="text-3xl sm:text-4xl font-bold">{item.count}</p>
            <p className="text-lg sm:text-xl font-semibold">{item.title}</p>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCard;
