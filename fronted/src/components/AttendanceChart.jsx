import React from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const AttendanceChart = ({ data }) => {
  const chartData = {
    labels: ["Present", "Absent", "WFH", "Leave"],
    datasets: [
      {
        data: [
          data.present || 0,
          data.absent || 0,
          data.wfh || 0,
          data.leave || 0,
        ],
        backgroundColor: [
          "#4CAF50", // Green
          "#F44336", // Red
          "#3B82F6", // Blue
          "#F59E0B", // Yellow
        ],
        borderColor: "#ffffff",
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          font: {
            size: 14,
          },
        },
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  return (
    <div className="bg-white p-6 shadow-xl rounded-3xl mt-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Attendance Summary
      </h2>
      <div className="h-64 sm:h-72">
        <Pie data={chartData} options={chartOptions} />
      </div>
    </div>
  );
};

export default AttendanceChart;
