// src/pages/Dashboard.jsx
import React from "react";

// Components
import Header from "../components/Header";
import StatsCard from "../components/StatsCard";
import AttendanceChart from "../components/AttendanceChart";
import LeaveTable from "../components/LeaveTable";
import JobCard from "../components/JobCard";
import QuickLinks from "../components/QuickLinks";
import Footer from "../components/Footer";
import ActivitiesPage from "./ActivitiesPage"; // सही path

const Dashboard = () => {
  const sampleActivities = [
    { type: "join", message: "John joined the company", user: "HR Admin", time: "2 hrs ago" },
    { type: "leave", message: "Sarah applied for leave", user: "Sarah Khan", time: "5 hrs ago" },
    { type: "document", message: "Payroll updated", user: "System", time: "1 day ago" },
    { type: "event", message: "Team meeting scheduled", user: "Manager", time: "2 days ago" },
  ];

  const attendanceData = { present: 80, absent: 5, wfh: 10, leave: 5 };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div className="px-6 py-6 space-y-6 max-w-7xl mx-auto">
        {/* Stats Cards */}
        <StatsCard />

        {/* Activities + Attendance Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ActivitiesPage activities={sampleActivities} />
          <div className="bg-white p-5 rounded-xl shadow-sm h-96"> {/* Height reduced */}
            <AttendanceChart data={attendanceData} />
          </div>
        </div>

        {/* Leave Table, Job Card, Quick Links */}
        <LeaveTable />
        <JobCard />
        <QuickLinks />

      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
