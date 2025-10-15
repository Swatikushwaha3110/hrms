import React from "react";
import { FaMapMarkerAlt, FaBriefcase, FaClock } from "react-icons/fa";

const JobCard = ({ jobs }) => {
  return (
    <div className="bg-white p-6 shadow-xl rounded-3xl mt-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Recent Job Openings
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs && jobs.length > 0 ? (
          jobs.map((job, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between"
            >
              {/* Job Title */}
              <h3 className="text-lg font-bold text-gray-900 mb-2 hover:text-blue-600 transition">
                {job.title}
              </h3>

              {/* Department */}
              <p className="text-sm text-gray-600 mb-3">{job.department}</p>

              {/* Job Details */}
              <div className="flex flex-col gap-2 mb-3">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <FaMapMarkerAlt /> <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <FaBriefcase /> <span>{job.type || "Full-time"}</span>
                </div>
                {job.postedOn && (
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <FaClock /> <span>{job.postedOn}</span>
                  </div>
                )}
              </div>

              {/* Apply Button */}
              <button className="mt-auto w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition shadow-lg">
                Apply Now
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-center col-span-3">
            No job openings available.
          </p>
        )}
      </div>
    </div>
  );
};

export default JobCard;
