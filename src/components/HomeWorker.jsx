import React, { useEffect, useRef, useState } from "react";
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
import Navbar from "../components/Navbar";
import axios from "axios";
import BASE_URL from "../utils/constant";
import Shimmer from "./Shimmer";
import WorkerJobDetails from "./WorkerJobDetails";
import Toast from "./Toast";
import { getJobImage } from "../utils/getJobImage";
import WorkerOngoingJobs from "./WorkerOngoingJobs";
import WorkerHistory from "./WorkerHistory";
import WorkerProfile from "./WorkerProfile";
import { Navigate, useNavigate } from "react-router-dom";

const HomeWorker = () => {
  const debounceTimer = useRef(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [jobs, setJobs] = useState();
  const [allJobs, setAllJobs] = useState();
  const [jobDetails, setJobDetails] = useState();
  const [showDetails, setShowDetails] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [showSavedToast, setShowSavedToast] = useState(false);
  const [text, setText] = useState("");
  const [activeMenu, setActiveMenu] = useState("Home"); // 👈 added
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const navigate = useNavigate();

  const getJobs = async (page) => {
    try {
      const res = await axios.get(`${BASE_URL}/worker/jobs/available?page=${page}&limit=6`, {
        withCredentials: true,
      });
      setJobs(res?.data);
      setAllJobs(res?.data);
      setHasMore(res?.data.length===6);
    } catch (err) {
      console.log(err);
    }
  };
  const handlePageChange = async (newPage)=>{
    setCurrentPage(newPage);
    getJobs(newPage);
  }
  const handleLogout = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/logout",
        {},
        { withCredentials: true }
      );
      return navigate("/loginworker");
    } catch (err) {
      console.log(err);
      return navigate("/error");
    }
  };
  // debouncing
  const handleSearch = async (text) => {
    clearTimeout(debounceTimer.current);
    if (!text.trim()) return setJobs(allJobs);
    debounceTimer.current = setTimeout(async () => {
      try {
        const filteredJobs = await axios.get(
          `${BASE_URL}/worker/jobs/search?query=${text}`,
          { withCredentials: true }
        );
        if (!filteredJobs || filteredJobs?.data.length === 0)
          return setJobs(allJobs);
        setJobs(filteredJobs?.data);
        setHasMore(allJobs.length === 6);
      } catch (err) {
        console.log(err);
        return navigate("/error");
      }
    }, 500);
  };

  useEffect(() => {
    getJobs(1);
  }, []);

  const menuItems = [
    { icon: <Home size={20} />, label: "Home" },
    { icon: <Briefcase size={20} />, label: "Ongoing Jobs" },
    { icon: <History size={20} />, label: "History" },
    { icon: <User size={20} />, label: "Profile" },
    { icon: <Settings size={20} />, label: "Settings" },
  ];

  if (!jobs)
    return (
      <div>
        <Shimmer />
      </div>
    );

  return (
    <div className="bg-[#0d1117] min-h-screen text-white overflow-x-hidden">
      <div className="mb-15">
        <Navbar />
      </div>
      {showSavedToast && <Toast text="Profile Saved" />}

      <div className="flex relative">
        {/* Mobile Menu Button */}
        <button
          className="lg:hidden absolute top-3 left-3 z-30 bg-[#1a1f24] p-2 rounded-md"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <Menu />
        </button>

        {/* Sidebar */}
        <div
          className={`fixed lg:static top-0 left-0 bg-[#111418] p-5 min-h-screen border-r border-gray-800 w-60 
          transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          lg:translate-x-0 transition-transform duration-300 ease-in-out z-20`}
        >
          <h2 className="text-lg font-semibold text-gray-300 mb-6 px-2 hidden lg:block">
            Menu
          </h2>
          <div className="space-y-3 mt-12 lg:mt-0">
            {menuItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveMenu(item.label)} // 👈 switch view
                className={`flex items-center space-x-3 w-full text-left px-3 py-2 rounded-lg transition ${
                  activeMenu === item.label
                    ? "bg-[#1e2329] text-[#00ff99]"
                    : "hover:bg-[#1e2329]"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
            {/*LogOut*/}
            <button
              className="flex items-center space-x-3 w-full text-left px-3 py-2 rounded-lg transition hover:bg-red-500"
              onClick={handleLogout}
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
        {/* Main Section */}
        <main className="flex-1 p-6 w-full">
          {activeMenu === "Home" && jobs.length > 0 && (
            <>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6 mt-10 lg:mt-0">
                <h2 className="text-2xl font-semibold">Available Jobs</h2>
                <div>
                  {showToast && <Toast text="Applied Successfuly" />}
                  {showSavedToast && <Toast text="Profile Saved" />}
                </div>
                <div className="flex flex-row gap-5">
                  <input
                    type="text"
                    placeholder="Search job..."
                    className="bg-[#1a1f24] text-gray-300 px-4 py-2 rounded-lg outline-none w-full sm:w-64 focus:ring-2 focus:ring-[#00ff99]"
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value);
                      handleSearch(e.target.value);
                    }}
                  />
                  <button
                    className="bg-green-600 px-4 rounded-xl"
                    onClick={() => handleSearch(text)}
                  >
                    Search
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-3 gap-6">
                {jobs.map((job, index) => (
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
                    <p className="text-gray-400 text-sm mb-2">
                      {job.description}
                    </p>
                    <p className="text-blue-400 text-sm mb-2">{job.category}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-[#00ff99] font-semibold">
                        ₹{job.price}
                      </span>
                      <span className="text-gray-400 text-xs flex items-center gap-1">
                        <MapPin size={12} className="text-[#00ff99]" />
                        {job.address}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              {/* ✅ Pagination Buttons */}
              <div className="flex justify-center items-center gap-4 mt-8">
                <button
                  className={`px-4 py-2 rounded-lg ${
                    currentPage === 1
                      ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                      : "bg-[#1a1f24] hover:bg-[#23282f] text-white"
                  }`}
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  Previous
                </button>

                <span className="text-gray-400">
                  Page <span className="text-[#00ff99]">{currentPage}</span>
                </span>

                <button
                  className={`px-4 py-2 rounded-lg ${
                    !hasMore
                      ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                      : "bg-[#1a1f24] hover:bg-[#23282f] text-white"
                  }`}
                  disabled={!hasMore}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next
                </button>
              </div>
            </>
          )}

          {activeMenu === "Ongoing Jobs" && (
            <div className="text-center text-white text-l">
              <WorkerOngoingJobs />
            </div>
          )}

          {activeMenu === "History" && (
            <div className="text-center text-gray-400 text-l">
              <WorkerHistory />
            </div>
          )}

          {activeMenu === "Profile" && (
            <div className="text-center text-gray-400">
              <WorkerProfile setShowSavedToast={setShowSavedToast} />
            </div>
          )}

          {activeMenu === "Settings" && (
            <div className="text-center mt-20 text-gray-400 text-xl">
              ⚙️ Settings Page.
            </div>
          )}
        </main>
      </div>

      {showDetails && (
        <WorkerJobDetails
          job={jobDetails}
          setShowDetails={setShowDetails}
          setShowToast={setShowToast}
          onJobApplied={(jobId) => {
            setJobs((jobs) => jobs.filter((j) => j._id !== jobId));
          }}
        />
      )}
    </div>
  );
};

export default HomeWorker;
