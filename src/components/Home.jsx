import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [redirectType, setRedirectType] = useState("");
  const cities = [
    "Delhi",
    "Mumbai",
    "Kolkata",
    "Chennai",
    "Bengaluru",
    "Hyderabad",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Surat",
    "Lucknow",
    "Kanpur",
    "Nagpur",
    "Indore",
    "Thane",
    "Bhopal",
    "Patna",
    "Vadodara",
    "Agra",
    "Varanasi",
    "Ranchi",
    "Lohardaga",
    "Guwahati",
    "Chandigarh",
    "Coimbatore",
    "Noida",
    "Bhubaneswar",
    "Srinagar",
    "Imphal",
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col text-neutral">
      {/* Navbar */}
      <nav className="flex flex-row justify-between py-4 px-4 shadow-md bg-amber-50 items-center sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <img
            src="/images/logo1.jpg"
            alt="Local Hands Logo"
            className="w-15 h-12 rounded-md shadow-sm"
          />
          <h1 className="text-xl font-semibold tracking-tight">Local Hands</h1>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium">
          <a href="/help" className="hover:text-primary transition-colors">
            Help
          </a>
          <a href="/about" className="hover:text-primary transition-colors">
            About Us
          </a>
          <a
            className="btn btn-sm btn-outline rounded-full px-4 border-primary text-primary hover:bg-primary hover:text-white"
            onClick={() => {
              setRedirectType("login");
              setRoleModalOpen(true);
            }}
          >
            Login
          </a>
          <a
            className="btn btn-sm btn-primary rounded-full px-4 text-white"
            onClick={() => {
              setRedirectType("signup");
              setRoleModalOpen(true);
            }}
          >
            Sign Up
          </a>
        </div>
      </nav>

      {/* Hero */}
      <motion.section
        className="flex flex-col items-center justify-center py-16 text-center px-4 bg-gradient-to-b from-[#F8F9FA] to-[#FFFFFF]"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-3">
          Empowering Local Workers, Local For Vocal
        </h2>
        <p className="text-gray-600 max-w-2xl text-sm md:text-base">
          Local Hands bridges the gap between skilled workers and those who need
          reliable help. From electricians and plumbers to tutors and designers
          — connect with trusted locals easily.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <div
            onClick={() => {
              setRedirectType("signup");
              setRoleModalOpen(true);
            }}
            className="btn btn-primary rounded-full px-8 text-white"
          >
            Join Now
          </div>
          <div
            onClick={() => {
              setRedirectType("login");
              setRoleModalOpen(true);
            }}
            className="btn btn-outline rounded-full px-8"
          >
            Login
          </div>
        </div>
      </motion.section>

      {/* Work Type Grid */}
      <section className="py-12 px-6 bg-[#FFFFFF]">
        <h3 className="text-2xl font-semibold text-center mb-8">
          Find Work That Fits You
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 place-items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center bg-base-100 p-4 rounded-xl shadow-md w-60 h-70 justify-center"
          >
            <img
              src="/images/electrician.jpg"
              alt="Electrician"
              className="w-55 h-65 mb-2"
            />
            <p className="font-medium text-l text-amber-50">Electrician</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center bg-base-100 p-4 rounded-xl shadow-md w-60 h-70 justify-center"
          >
            <img
              src="/images/plumber.jpg"
              alt="Plumber"
              className="w-55 h-65 mb-2"
            />
            <p className="font-medium text-l text-amber-50">Plumber</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center bg-base-100 p-4 rounded-xl shadow-md w-60 h-70 justify-center"
          >
            <img
              src="/images/driver.jpg"
              alt="Electrician"
              className="w-55 h-65 mb-2"
            />
            <p className="font-medium text-l text-amber-50">Driver</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center bg-base-100 p-4 rounded-xl shadow-md w-60 h-70 justify-center"
          >
            <img
              src="/images/cook.jpg"
              alt="Electrician"
              className="w-55 h-65 mb-2"
            />
            <p className="font-medium text-l text-amber-50">Cook</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center bg-base-100 p-4 rounded-xl shadow-md w-60 h-70 justify-center"
          >
            <img
              src="/images/beautician.jpg"
              alt="Electrician"
              className="w-55 h-65 mb-2"
            />
            <p className="font-medium text-l text-amber-50">Beautician</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center bg-base-100 p-4 rounded-xl shadow-md w-60 h-70 justify-center"
          >
            <img
              src="/images/painter.jpg"
              alt="Electrician"
              className="w-55 h-65 mb-2"
            />
            <p className="font-medium text-l text-amber-50">Painter</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center bg-base-100 p-4 rounded-xl shadow-md w-60 h-70 justify-center"
          >
            <img
              src="/images/mehandi.jpg"
              alt="Electrician"
              className="w-55 h-65 mb-2"
            />
            <p className="font-medium text-l text-amber-50">Mehandi</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center bg-base-100 p-4 rounded-xl shadow-md w-60 h-70 justify-center"
          >
            <img
              src="/images/teacher.jpg"
              alt="Electrician"
              className="w-55 h-65 mb-2"
            />
            <p className="font-medium text-l text-amber-50">Teacher</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center bg-base-100 p-4 rounded-xl shadow-md w-60 h-70 justify-center"
          >
            <img
              src="/images/maid.jpg"
              alt="Electrician"
              className="w-55 h-65 mb-2"
            />
            <p className="font-medium text-l text-amber-50">Maid</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center bg-base-100 p-4 rounded-xl shadow-md w-60 h-70 justify-center"
          >
            <img
              src="/images/cleaner.jpg"
              alt="Electrician"
              className="w-55 h-65 mb-2"
            />
            <p className="font-medium text-l text-amber-50">Cleaner</p>
          </motion.div>
        </div>
      </section>
      {/* Animated Local Hands Section */}
      <section className="py-16 flex flex-col items-center justify-center bg-white border-y-4 border-blue-500/20 shadow-sm">
        <motion.h2
          className="text-4xl md:text-5xl font-bold flex items-center justify-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-blue-600 drop-shadow-sm">Local&nbsp;</span>
          <motion.span
            animate={{
              backgroundPosition: ["50% 0%", "50% 100%", "50% 0%"],
              opacity: [0.8, 1, 0.8],
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="bg-gradient-to-b from-blue-500 via-cyan-400 to-indigo-500 bg-[length:200%_200%] text-transparent bg-clip-text drop-shadow-md"
          >
            Hands
          </motion.span>
        </motion.h2>

        <motion.div
          className="w-40 h-1 mt-4 rounded-full bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 shadow-lg"
          animate={{
            opacity: [0.6, 1, 0.6],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        ></motion.div>

        <motion.p
          className="mt-6 text-gray-600 max-w-xl text-center text-sm md:text-base px-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our name says it all — “Local Hands” is about uplifting those who work
          with skill, dedication, and pride. Watch our mission come alive with
          every helping hand.
        </motion.p>
      </section>
      <section>
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-center md:gap-8">
            <div>
              <div className="max-w-prose md:max-w-none">
                <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </h2>

                <p className="mt-4 text-gray-700">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Tenetur doloremque saepe architecto maiores repudiandae amet
                  perferendis repellendus, reprehenderit voluptas sequi.
                </p>
              </div>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1731690415686-e68f78e2b5bd?q=80&amp;w=2670&amp;auto=format&amp;fit=crop&amp;ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                className="rounded"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
      <section>
  <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-center md:gap-8">
      
      {/* Image First */}
      <div className="md:order-1">
        <img
          src="https://images.unsplash.com/photo-1731690415686-e68f78e2b5bd?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          className="rounded"
          alt=""
        />
      </div>

      {/* Text Second */}
      <div className="md:order-2">
        <div className="max-w-prose md:max-w-none">
          <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </h2>

          <p className="mt-4 text-gray-700">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur doloremque saepe
            architecto maiores repudiandae amet perferendis repellendus, reprehenderit voluptas
            sequi.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>


      {/* Worker Carousel (Manually Added) */}
      <section className="py-12 bg-[#F8F9FA]">
        <h3 className="text-2xl font-semibold text-center mb-6">
          Stories from Our Workers
        </h3>
        <div className="flex overflow-x-auto gap-6 px-4 snap-x snap-mandatory scroll-smooth">
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="flex-shrink-0 snap-center w-72 md:w-80 bg-white rounded-2xl shadow-md overflow-hidden"
          >
            <img
              src="./images/worker1.jpg"
              alt="Amit Kumar"
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-center">
              <h4 className="font-bold text-lg">Amit Kumar</h4>
              <p className="text-gray-600 mt-2 text-sm">
                Electrician with 5 years of experience in residential projects.
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="flex-shrink-0 snap-center w-72 md:w-80 bg-white rounded-2xl shadow-md overflow-hidden"
          >
            <img
              src="./images/worker2.jpg"
              alt="Priya Sharma"
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-center">
              <h4 className="font-bold text-lg">Priya Sharma</h4>
              <p className="text-gray-600 mt-2 text-sm">
                Skilled cook specialized in Indian and Chinese cuisine.
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="flex-shrink-0 snap-center w-72 md:w-80 bg-white rounded-2xl shadow-md overflow-hidden"
          >
            <img
              src="./images/worker3.jpg"
              alt="Ravi Singh"
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-center">
              <h4 className="font-bold text-lg">Ravi Singh</h4>
              <p className="text-gray-600 mt-2 text-sm">
                Painter with a keen eye for detail and finishing.
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="flex-shrink-0 snap-center w-72 md:w-80 bg-white rounded-2xl shadow-md overflow-hidden"
          >
            <img
              src="./images/worker4.jpg"
              alt="Sneha Patel"
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-center">
              <h4 className="font-bold text-lg">Sneha Patel</h4>
              <p className="text-gray-600 mt-2 text-sm">
                Experienced tutor helping kids with maths and science.
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="flex-shrink-0 snap-center w-72 md:w-80 bg-white rounded-2xl shadow-md overflow-hidden"
          >
            <img
              src="./images/worker5.jpg"
              alt="Manish Verma"
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-center">
              <h4 className="font-bold text-lg">Manish Verma</h4>
              <p className="text-gray-600 mt-2 text-sm">
                Plumber with expertise in residential and commercial work.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Banner */}
      <motion.section
        className="bg-primary text-white text-center py-16 px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-bold mb-2">Join Local Hands</h2>
        <p className="text-sm mb-4">
          Be part of India’s movement towards self-reliance. Support *Make in
          India* and empower our skilled workforce.
        </p>
        <a
          href="/signup"
          className="btn btn-outline text-white border-white rounded-full px-8 hover:bg-white hover:text-primary transition-all"
        >
          Get Started
        </a>
      </motion.section>

      {/* Cities */}
      <section className="py-12 px-6 bg-[#FFFFFF] text-center">
        <h3 className="text-2xl font-semibold mb-6">
          We’re Now in These Cities
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-gray-700 text-sm">
          {cities.map((city, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="p-2 rounded-lg hover:bg-base-200 transition"
            >
              {city}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-gray-500 border-t border-base-200 bg-[#FAFAFA]">
        <p>© {new Date().getFullYear()} Local Hands. All rights reserved.</p>
        <p className="text-xs mt-1">
          Built with ❤️ for India’s local workforce.
        </p>
      </footer>

      {roleModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-80 h-80 border-2 text-center items-center justify-center">
            <h2 className="text-xl font-semibold mb-4">Select Your Role</h2>
            <p className="mb-6 text-gray-600">Are you a User or a Worker?</p>
            <div className="flex justify-center gap-4">
              <Link
                to={`/${redirectType}` + `user`}
                className="btn btn-primary px-6"
                onClick={() => setRoleModalOpen(false)}
              >
                User
              </Link>
              <Link
                to={`/${redirectType}` + `worker`}
                className="btn btn-outline px-6"
                onClick={() => setRoleModalOpen(false)}
              >
                Worker
              </Link>
            </div>
            <button
              onClick={() => setRoleModalOpen(false)}
              className="mt-4 text-sm text-gray-500 hover:text-gray-700"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
