import axios from "axios";
import React from "react";
import BASE_URL from "../utils/constant";

const UserAssignedDetails = ({ job, setShowDetails }) => {
  const assignedWorker = job?.assignedWorker || [];

  // Color for price
  const getPriceColor = (price) => {
    if (price < 100) return "text-white";
    if (price < 1000) return "text-yellow-400";
    if (price < 10000) return "text-red-400";
    return "text-purple-400";
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="relative w-11/12 md:w-3/4 lg:w-2/3 xl:w-1/2 bg-white/20 backdrop-blur-2xl border border-white/30 rounded-3xl shadow-2xl p-8 text-gray-100">
        {/* Close Button */}
        <button
          onClick={() => setShowDetails(false)}
          className="absolute top-4 right-4 text-white hover:text-gray-200 text-2xl font-bold"
        >
          ✕
        </button>

        {/* Job Details */}
        <h3 className="text-3xl font-semibold text-center mb-8 bg-gradient-to-r from-indigo-300 via-purple-400 to-pink-300 bg-clip-text text-transparent">
          Job Details
        </h3>

        <div className="space-y-4 mb-10 text-lg">
          <div>
            <span className="font-semibold text-gray-200">Title: </span>
            {job?.title}
          </div>
          <div>
            <span className="font-semibold text-gray-200">Price: </span>
            <span className={`${getPriceColor(job?.price)}`}>
              ₹{job?.price}
            </span>
          </div>
          <div>
            <span className="font-semibold text-gray-200">Pincode: </span>
            {job?.pincode}
          </div>
          <div>
            <span className="font-semibold text-gray-200">Description: </span>
            {job?.description}
          </div>
          <div>
            <span className="font-semibold text-gray-200">Category: </span>
            {job?.category}
          </div>
          <div>
            <span className="font-semibold text-gray-200">Status: </span>
            {job?.status}
          </div>
        </div>

        {/* Applied Workers */}
        <h4 className="text-2xl font-semibold mb-4 text-center bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
          Assigned Worker
        </h4>

        {assignedWorker.length === 0 ? (
          <p className="text-center text-gray-300 italic">
            No workers have applied yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
              <div
                className="bg-white/20 backdrop-blur-xl border border-white/20 rounded-2xl p-5 flex items-center gap-4 shadow-md hover:scale-105 transition-transform duration-300"
              >
                <img
                  src={assignedWorker.photoUrl}
                  alt={assignedWorker.firstName}
                  className="w-16 h-16 rounded-full border-2 border-white object-cover"
                />
                <div className="flex flex-col">
                  <div className="flex flex-row items-center">
                    <span className="font-semibold text-lg">
                      {assignedWorker.firstName} {assignedWorker.lastName}
                    </span>
                  </div>
                  <span className="text-sm text-gray-300">
                    Rating: ⭐ {assignedWorker.rating ?? 0}
                  </span>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {assignedWorker.skills.length > 0 ? (
                      assignedWorker.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="bg-white/20 text-gray-200 px-2 py-1 rounded-md text-xs"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-gray-400 italic">
                        No skills listed
                      </span>
                    )}
                  </div>
                </div>
              </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserAssignedDetails;
