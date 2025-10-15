import React from "react";
import { FaBell, FaUserCircle, FaBars } from "react-icons/fa";

const Header = ({ onMenuClick }) => {
  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50 px-4 py-3 flex justify-between items-center">
      {/* Left: Logo + Title */}
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 rounded hover:bg-gray-100" onClick={onMenuClick}>
          <FaBars className="w-6 h-6 text-gray-600" />
        </button>

        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold flex items-center justify-center rounded-full">
          HR
        </div>

        <h1 className="text-xl font-semibold text-gray-800 hidden sm:block">
          HR Nexus Dashboard
        </h1>
      </div>

      {/* Right: Notifications + Profile */}
      <div className="flex items-center gap-5">
        <button className="relative p-2 hover:bg-gray-100 rounded-full transition">
          <FaBell className="w-5 h-5 text-gray-600" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white w-4 h-4 text-xs flex items-center justify-center rounded-full shadow">
            3
          </span>
        </button>

        <div className="relative group">
          <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-full transition">
            <FaUserCircle className="text-gray-600 w-6 h-6" />
            <span className="hidden md:block text-gray-700 font-medium">Admin</span>
          </button>

          {/* Dropdown */}
          <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-md w-40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
            <ul className="py-2 text-sm text-gray-700">
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Profile</li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Settings</li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-500">Logout</li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
