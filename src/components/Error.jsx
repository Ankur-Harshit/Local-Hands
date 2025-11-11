import React from "react";
import { AlertTriangle } from "lucide-react";

const Error = ({ message = "Something went wrong!", onRetry }) => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#0d1117] text-center px-6">
      {/* Icon */}
      <div className="bg-red-500/10 p-6 rounded-full border border-red-500/30 shadow-[0_0_20px_#ff4d4d40]">
        <AlertTriangle size={60} className="text-red-500 animate-pulse" />
      </div>

      {/* Title & Message */}
      <h2 className="text-3xl text-white font-semibold mt-6">
        Oops! Something went wrong.
      </h2>
      <p className="text-gray-400 mt-2 max-w-md">
        {message}
      </p>

      {/* Retry Button */}
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-6 px-6 py-2.5 bg-[#00ff99]/90 hover:bg-[#00ff99] text-black font-semibold rounded-lg transition-all duration-300 shadow-[0_0_10px_#00ff99]/40"
        >
          Try Again
        </button>
      )}

      {/* Decorative glow line */}
      <div className="absolute bottom-10 w-40 h-1 bg-[#00ff99]/50 blur-lg rounded-full"></div>
    </div>
  );
};

export default Error;
