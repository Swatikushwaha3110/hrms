import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">HRMS Pro</h2>
          <p className="text-gray-400">
            HRMS Pro helps you manage employees, attendance, payroll, and more efficiently.
          </p>
          <p className="mt-4 text-gray-400">© 2025 HRMS Pro. All rights reserved.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-blue-500 transition-colors">Home</a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-500 transition-colors">Employees</a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-500 transition-colors">Attendance</a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-500 transition-colors">Payroll</a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-500 transition-colors">Jobs</a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="bg-blue-600 hover:bg-blue-700 p-3 rounded-full transition">
              <FaFacebookF />
            </a>
            <a href="#" className="bg-blue-400 hover:bg-blue-500 p-3 rounded-full transition">
              <FaTwitter />
            </a>
            <a href="#" className="bg-blue-700 hover:bg-blue-800 p-3 rounded-full transition">
              <FaLinkedinIn />
            </a>
            <a href="#" className="bg-pink-500 hover:bg-pink-600 p-3 rounded-full transition">
              <FaInstagram />
            </a>
          </div>
          <p className="mt-6 text-gray-400 text-sm">Made with ❤️ by HRMS Team</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
