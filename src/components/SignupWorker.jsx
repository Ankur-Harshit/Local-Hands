import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import BASE_URL from "../utils/constant";

const SignupWorker = () => {
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(true);
  const [showSignUp, setShowSignUp] = useState(false);

  const handleSendotp = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/request-otp",
        {
          email: email,
        },
        {
          withCredentials: true,
        }
      );
      setShowOtp(false);
      setShowSignUp(true);
    } catch (err) {
      console.log(err);
      setError(err?.response?.data);
    }
  };

  const handleSignUp = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/signup-worker",
        { firstName, lastName, email, password, otp },
        { withCredentials: true }
      );
      return navigate("/loginworker");
    } catch (err) {
      console.log(err);
      setError(err?.response?.data);
    }
  };
  return (
    <div
      data-theme="androidtheme"
      className="min-h-screen bg-gradient-to-br from-[#E9EAF6] to-[#FAFAFA] flex flex-col
      bg-[url('https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687')] bg-cover bg-center"
    >
      {/* ===== Navbar ===== */}
      <nav className="flex items-center justify-between px-6 py-4 shadow-sm bg-amber-50 sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <img
            src="/images/logo1.jpg"
            alt="Local Hands Logo"
            className="w-15 h-12 rounded-md shadow-sm"
          />
          <h1 className="text-xl font-semibold tracking-tight text-black">
            Local Hands
          </h1>
        </div>
      </nav>

      {/* ===== Main Content ===== */}
      <div className="flex flex-col items-center justify-center flex-grow px-4 py-4">
        <div className="w-full max-w-md bg-base-200 rounded-xl shadow-xl shadow-neutral-900 p-8 space-y-6 backdrop-blur-md">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-primary">Sign Up</h2>
            <h2 className="text-sm font-light text-white">
              Discover Works as per your need
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="label">
                <span className="label-text font-medium">First Name</span>
              </label>
              <input
                type="text"
                placeholder="First Name"
                className="input input-bordered w-full rounded-xl focus:input-primary"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                }}
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text font-medium">Last Name</span>
              </label>
              <input
                type="text"
                placeholder="Last Name"
                className="input input-bordered w-full rounded-xl focus:input-primary"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                }}
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text font-medium">Email</span>
              </label>
              <input
                type="email"
                placeholder="example@email.com"
                className="input input-bordered w-full rounded-xl focus:input-primary"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-medium">Password</span>
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="input input-bordered w-full rounded-xl focus:input-primary"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
              />
            </div>
            {showSignUp && (
              <div>
                <label className="label">
                  <span className="label-text font-medium">OTP</span>
                </label>
                <input
                  type="text"
                  placeholder="otp"
                  className="input input-bordered w-full rounded-xl focus:input-primary"
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value);
                  }}
                />
              </div>
            )}
            {error && (
              <div className="text-red-400 text-center text-sm font-medium">
                {error}
              </div>
            )}
            {showOtp && (
              <button
                className="btn btn-primary w-full rounded-full mt-2"
                onClick={handleSendotp}
              >
                Send OTP
              </button>
            )}
            {showSignUp && (
              <button
                className="btn btn-primary w-full rounded-full mt-2"
                onClick={handleSignUp}
              >
                Sign Up
              </button>
            )}
          </div>

          <div className="divider text-sm">or continue with</div>

          <div className="flex justify-center gap-4">
            <button className="btn btn-outline btn-sm rounded-full px-5">
              Google
            </button>
            <button className="btn btn-outline btn-sm rounded-full px-5">
              GitHub
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupWorker;
