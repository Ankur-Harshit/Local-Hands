import axios from "axios";
import BASE_URL from "../utils/constant";
import { use, useEffect, useState } from "react";
import Navbar from "./Navbar";
import Shimmer from "./Shimmer";
import UserJobDetails from "./UserJobDetails";
import UserAssignedDetails from "./UserAssignedDetails";

const UserAssignedJobs = () => {
  const [assignedJobs, setAssignedJobs] = useState();
  const [job, setJob] = useState();
  const [showDetails, setShowDetails] = useState(false);

  const getOngoingJobs = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/job/assigned", {
        withCredentials: true,
      });
      console.log(res);
      setAssignedJobs(res?.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getOngoingJobs();
  }, []);

  if (!assignedJobs || assignedJobs.length === 0)
    return (
      <div className="bg-[#0a0c12] min-h-screen flex items-center justify-center">
        <Shimmer />
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050509] via-[#0a0c12] to-[#1a1e29] text-white flex flex-col">
      <Navbar />
      <div className="p-6 mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {assignedJobs.map((job) => (
          <div
            key={job.title}
            className="group backdrop-blur-2xl bg-white/10 border border-white/10 rounded-3xl p-6 shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,200,255,0.3)] hover:scale-[1.02]"
          >
            <h2 className="text-xl font-semibold text-white/90 mb-2 group-hover:text-cyan-400 transition">
              {job.title}
            </h2>
            <p className="text-gray-300 mb-2">{job.description}</p>
            <p className="text-sm text-gray-400 italic mb-3">{job.category}</p>
            <p className="text-l text-green-500 italic mb-3">{job.status}</p>

            <div className="flex justify-between items-center mt-4">
              <span className="text-lg font-semibold text-cyan-400">
                ₹ {job.price}
              </span>
              <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg shadow-lg hover:shadow-[0_0_15px_rgba(0,255,255,0.5)] transition-all duration-300 hover:scale-105"
              onClick={() => {setShowDetails(true); setJob(job)}}
              >
                View Details
              </button>
            </div>
            <div className="bg-white/20 backdrop-blur-xl border border-white/20 rounded-2xl p-5 m-4 flex items-center gap-4 shadow-md hover:scale-105 transition-transform duration-300">
                <img className="w-16 h-16 rounded-full border-2 border-white object-cover" src={job?.assignedWorker?.photoUrl}></img>
                {job?.assignedWorker?.firstName + " " + job?.assignedWorker?.lastName}
            </div>
          </div>
        ))}
      </div>
      {showDetails && (<div>
        <UserAssignedDetails job={job} setShowDetails={setShowDetails} />
      </div>)}
    </div>
  );
};

export default UserAssignedJobs;
