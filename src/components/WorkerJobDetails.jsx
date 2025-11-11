import React, { useState } from "react";
import Toast from "./Toast";
import { MapPin, Tag, FileText, Wallet, Package, Home, X } from "lucide-react";
import axios from "axios";
import BASE_URL from "../utils/constant";

const WorkerJobDetails = ({
  job,
  setShowDetails,
  setShowToast,
  onJobApplied,
}) => {
  // Color for price
  const getPriceColor = (price) => {
    if (price < 100) return "text-green-400";
    if (price < 1000) return "text-yellow-400";
    if (price < 10000) return "text-red-400";
    return "text-purple-400";
  };
  const handleApply = async (jobId) => {
    try {
      const res = await axios.post(
        BASE_URL + "/worker/jobs/apply/" + jobId,
        {},
        {
          withCredentials: true,
        }
      );
      onJobApplied(jobId);
      setShowDetails(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
    } catch (err) {
      const msg = err.response?.data || "Failed to apply for job";
      console.error("Error applying:", msg);
      alert(msg);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-11/12 md:w-3/4 lg:w-2/3 xl:w-1/2 bg-gradient-to-br from-[#141720]/90 to-[#1b1f29]/90 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl p-8 text-gray-100 transform transition-all duration-300 scale-100 hover:scale-[1.01]">
        {/* Close Button */}
        <button
          onClick={() => setShowDetails(false)}
          className="absolute top-5 right-6 text-white hover:text-gray-300 text-2xl font-bold"
        >
          <X />
        </button>

        {/* Header */}
        <h3 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Job Details
        </h3>

        {/* Job Info */}
        <div className="space-y-5 text-[1.05rem] leading-relaxed">
          <div className="flex items-center gap-3">
            <Tag size={20} className="text-blue-400" />
            <span className="font-semibold text-gray-200">Title:</span>
            <span className="text-gray-300">{job?.title}</span>
          </div>

          <div className="flex items-center gap-3">
            <Wallet size={20} className="text-green-400" />
            <span className="font-semibold text-gray-200">Price:</span>
            <span className={`${getPriceColor(job?.price)} font-medium`}>
              ₹{job?.price}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <MapPin size={20} className="text-red-400" />
            <span className="font-semibold text-gray-200">Pincode:</span>
            <span className="text-gray-300">{job?.pincode}</span>
          </div>

          <div className="flex items-start gap-3">
            <FileText size={20} className="text-purple-400 mt-1" />
            <span className="font-semibold text-gray-200">Description:</span>
            <span className="text-gray-300">{job?.description}</span>
          </div>

          <div className="flex items-center gap-3">
            <Package size={20} className="text-yellow-400" />
            <span className="font-semibold text-gray-200">Category:</span>
            <span className="text-gray-300">{job?.category}</span>
          </div>

          <div className="flex items-start gap-3">
            <Home size={20} className="text-pink-400 mt-1" />
            <span className="font-semibold text-gray-200">Address:</span>
            <span className="text-gray-300">{job?.address}</span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8"></div>

        {/* Footer */}
        <div className="text-center space-y-3">
          <p className="text-gray-400 text-lg italic">
            Worker not assigned yet.
          </p>
          <button
            className="px-8 py-3 rounded-md bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold cursor-pointer transition-all duration-300"
            onClick={() => {
              handleApply(job._id);
            }}
          >
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default WorkerJobDetails;
