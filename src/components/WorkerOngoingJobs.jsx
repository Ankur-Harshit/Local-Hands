import axios from "axios";
import BASE_URL from "../utils/constant";
import Shimmer from "./Shimmer";
import Toast from "./Toast";
import { getJobImage } from "../utils/getJobImage";
import { useEffect, useState } from "react";
import {
  Home,
  Briefcase,
  History,
  User,
  Settings,
  LogOut,
  Menu,
  MapPin,
} from "lucide-react";
import WorkerOngoingJobDetails from "./WorkerOngoingJobDetails";

const WorkerOngoingJobs = () => {
  const [ongoingJobs, setOngoingJobs] = useState();
  const [showDetails, setShowDetails] = useState();
  const [jobDetails, setJobDetails] = useState();
  const getOngoingJobs = async () => {
    try {
      const res = await axios.get(BASE_URL + "/worker/jobs/ongoing", {
        withCredentials: true,
      });
      setOngoingJobs(res?.data);
      console.log(res);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    getOngoingJobs();
  }, []);
  if (!ongoingJobs || ongoingJobs.length === 0)
    return (
      <div>
        <Shimmer />
      </div>
    );
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6 mt-10 lg:mt-0">
        <h2 className="text-2xl font-semibold">Ongoing Jobs</h2>
        {/* <div>{showToast && <Toast text="Applied Successfuly" />}</div> */}
        <input
          type="text"
          placeholder="Search job..."
          className="bg-[#1a1f24] text-gray-300 px-4 py-2 rounded-lg outline-none w-full sm:w-64 focus:ring-2 focus:ring-[#00ff99]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-3 gap-6">
        {ongoingJobs.map((job, index) => (
          <div
            onClick={() => {
              setJobDetails(job);
              setShowDetails(true);
            }}
            key={index}
            className="bg-[#1a1f24] rounded-xl p-4 hover:bg-[#23282f] transition shadow-md cursor-pointer"
          >
            <img
              src={getJobImage(job.title)}
              alt={job.title}
              className="rounded-lg mb-3 h-40 w-full object-cover"
            />
            <h3 className="text-white text-lg font-semibold mb-1">
              {job.title}
            </h3>
            <p className="text-gray-400 text-sm mb-2">{job.description}</p>
            <p className="text-blue-400 text-sm mb-2">{job.category}</p>
            <div className="flex justify-between items-center">
              <span className="text-[#00ff99] font-semibold">₹{job.price}</span>
              <span className="text-gray-400 text-xs flex items-center gap-1">
                <MapPin size={12} className="text-[#00ff99]" />
                {job.address}
              </span>
            </div>
          </div>
        ))}
      </div>
      {showDetails && (
        <WorkerOngoingJobDetails 
        job = {jobDetails}
        setShowDetails={setShowDetails}
        getOngoingJobs={getOngoingJobs}
        />
      )}
    </div>
  );
};
export default WorkerOngoingJobs;
