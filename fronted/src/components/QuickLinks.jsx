import React from "react";
import { FaUsers, FaClock, FaMoneyBill, FaFileAlt, FaBriefcase, FaChartBar } from "react-icons/fa";

const QuickLinks = ({ links }) => {
  // Gradient map for different links
  const gradientMap = {
    "Employee List": "from-blue-400 to-blue-500",
    Attendance: "from-green-400 to-green-500",
    Payroll: "from-yellow-400 to-yellow-500",
    "Leave Management": "from-red-400 to-red-500",
    Jobs: "from-purple-400 to-purple-500",
    Reports: "from-teal-400 to-teal-500",
  };

  const iconMap = {
    "Employee List": FaUsers,
    Attendance: FaClock,
    Payroll: FaMoneyBill,
    "Leave Management": FaFileAlt,
    Jobs: FaBriefcase,
    Reports: FaChartBar,
  };

  return (
    <div className="bg-white p-6 shadow-xl rounded-3xl mt-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {links && links.length > 0 ? (
          links.map((link, index) => {
            const Icon = iconMap[link.label] || FaFileAlt;
            const gradient = gradientMap[link.label] || "from-gray-400 to-gray-500";

            return (
              <button
                key={index}
                onClick={link.onClick}
                className="flex flex-col items-center justify-center gap-2 p-4 border border-gray-200 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all bg-white"
              >
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-lg font-bold shadow-lg`}
                >
                  <Icon />
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">
                  {link.label}
                </span>
              </button>
            );
          })
        ) : (
          <p className="text-gray-400 text-center col-span-6">
            No quick actions available.
          </p>
        )}
      </div>
    </div>
  );
};

export default QuickLinks;
