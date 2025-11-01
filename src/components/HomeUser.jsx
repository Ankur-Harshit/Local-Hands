import axios from "axios";
import { useState } from "react";
import BASE_URL from "../utils/constant";
import { useNavigate } from "react-router-dom";
import UserProfile from "./UserProfile";
import UserSetting from "./UserSetting";
import Toast from "./Toast";

const HomeUser = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [createJob, setCreateJob] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const [jobTitle, setJobTitle] = useState("");
  const [JobDesc, setJobDesc] = useState("");
  const [jobCategory, setJobCategory] = useState("");
  const [jobPincode, setJobPincode] = useState("");
  const [jobLocation, setJobLocation] = useState("");
  const [jobPrice, setJobPrice] = useState(0);

  const navigate = useNavigate();

  const handleCreateJob = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/user/job/create",
        {
          title: jobTitle,
          description: JobDesc,
          category: jobCategory,
          price: jobPrice,
          location: jobLocation,
          pincode: jobPincode,
        },
        { withCredentials: true }
      );
      console.log(res);
    } catch (err) {
      console.log(err);
    }
  };

  const cards = [
    {
      title: "Create Job",
      desc: "Post a new job and connect with local workers.",
      color: "from-blue-500 to-indigo-500",
      image: "https://cdn-icons-png.flaticon.com/512/4315/4315609.png",
      action: () => {
        setCreateJob(true);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 5000);
      },
    },
    {
      title: "Pending Jobs",
      desc: "Track your ongoing tasks and progress easily.",
      color: "from-green-400 to-emerald-600",
      image: "https://cdn-icons-png.flaticon.com/512/3135/3135684.png",
      action: () => navigate("/user/job/pending"),
    },
    {
      title: "Assign Worker",
      desc: "Select and assign workers to your listed jobs.",
      color: "from-purple-400 to-violet-600",
      image: "https://cdn-icons-png.flaticon.com/512/992/992700.png",
      action: () => navigate("/user/job/assign"),
    },
    {
      title: "History",
      desc: "Review your past completed jobs anytime.",
      color: "from-orange-400 to-red-500",
      image: "https://cdn-icons-png.flaticon.com/512/2921/2921226.png",
      action: () => navigate("/user/job/history"),
    },
    {
      title: "Assigned Jobs",
      desc: "Explore new deals and discounts for your tasks.",
      color: "from-pink-400 to-rose-500",
      image: "https://cdn-icons-png.flaticon.com/512/1670/1670908.png",
      action: () => navigate("/user/job/assigned"),
    },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#050509] via-[#0a0c12] to-[#1a1e29] text-white overflow-hidden">
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[9999] w-full flex justify-center pointer-events-none">
        {showToast && <Toast text="Charging helooooooooo" />}
      </div>
      {/* SIDEBAR */}
      <aside
        className={`fixed md:static h-screen z-30 top-0 left-0 w-64 p-6 backdrop-blur-3xl bg-white/10 border-r border-white/10 shadow-2xl transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <img
              src="https://cdn-icons-png.flaticon.com/512/5968/5968705.png"
              alt="logo"
              className="w-8 h-8"
            />
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              LocalHands
            </h1>
          </div>

          {/* Close button (mobile) */}
          <button
            className="md:hidden text-white text-2xl font-bold"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-3">
          {[
            { name: "Home", key: "home", icon: "🏠" },
            { name: "My Profile", key: "profile", icon: "👤" },
            { name: "Settings", key: "settings", icon: "⚙️" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => {
                setActiveSection(item.key);
                setMenuOpen(false);
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeSection === item.key
                  ? "bg-gradient-to-r from-blue-500/30 to-cyan-500/30 border border-white/20 shadow-md"
                  : "hover:bg-white/10"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </button>
          ))}

          <button
            onClick={() => navigate("/logout")}
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/20 transition-all duration-200"
          >
            🚪 Logout
          </button>
        </nav>

        <div className="mt-auto text-center text-sm text-gray-400">
          © {new Date().getFullYear()} LocalHands
        </div>
      </aside>

      {/* MOBILE MENU TOGGLE (Floating Glowing Circle) */}
      <button
        className="md:hidden fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.8)] hover:shadow-[0_0_30px_rgba(59,130,246,1)] transition-all duration-300 border border-white/30 backdrop-blur-md"
        onClick={() => setMenuOpen(true)}
      >
        <span className="text-2xl font-bold text-white drop-shadow-lg">☰</span>
      </button>

      {/* MAIN CONTENT */}
      <main className="flex-1 relative p-6 md:p-10 overflow-y-auto">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.15),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(147,51,234,0.15),transparent_40%)]"></div>

        <div className="relative z-10 backdrop-blur-2xl bg-white/10 border border-white/10 rounded-3xl p-10 shadow-2xl transition-all duration-500 animate-fadeIn">
          {/* HOME */}
          {activeSection === "home" && (
            <div>
              <h2 className="text-4xl font-semibold mb-12 text-center text-white/90 drop-shadow-lg">
                Welcome Back 👋
                <span className="block text-2xl font-medium mt-2">
                  Manage your tasks effortlessly
                </span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl mx-auto">
                {cards.map((card) => (
                  <div
                    key={card.title}
                    onClick={card.action}
                    className={`p-6 rounded-3xl bg-gradient-to-br ${card.color} shadow-xl cursor-pointer hover:scale-105 transition-transform duration-300`}
                  >
                    <div className="flex flex-col items-center justify-center text-center text-white">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-16 h-16 mb-4 drop-shadow-md"
                      />
                      <h3 className="text-2xl font-semibold">{card.title}</h3>
                      <p className="text-sm opacity-90 mt-2">{card.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROFILE */}
          {activeSection === "profile" && (
            <div>
              <UserProfile />
            </div>
          )}

          {/* SETTINGS */}
          {activeSection === "settings" && (
            <div>
              <UserSetting />
            </div>
          )}
        </div>
      </main>

      {/* CREATE JOB MODAL */}
      {createJob && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-11/12 max-w-md text-gray-800 relative shadow-2xl">
            <h3 className="text-2xl font-semibold mb-6">Create Job</h3>
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 font-bold"
              onClick={() => setCreateJob(false)}
            >
              ✕
            </button>

            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Job Title"
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
              <input
                type="text"
                placeholder="Job Description"
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={JobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
              />
              <input
                type="text"
                placeholder="Category (comma separated)"
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={jobCategory}
                onChange={(e) => setJobCategory(e.target.value)}
              />
              <input
                type="text"
                placeholder="Pincode"
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={jobPincode}
                onChange={(e) => setJobPincode(e.target.value)}
              />
              <input
                type="text"
                placeholder="Location"
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={jobLocation}
                onChange={(e) => setJobLocation(e.target.value)}
              />
              <input
                type="number"
                placeholder="Price"
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={jobPrice}
                onChange={(e) => setJobPrice(e.target.value)}
              />
              <button
                className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition mt-2"
                onClick={() => {
                  handleCreateJob();
                  setCreateJob(false);
                }}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeUser;
