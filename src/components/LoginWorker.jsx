import axios from "axios";
import { motion } from "framer-motion";
import { use, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BASE_URL from "../utils/constant";

const LoginWorker = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const handleLogin = async ()=>{
    try{
      const res = await axios.post(BASE_URL + "/login-worker", {
        email, password
      }, {
        withCredentials: true,
      });
      console.log(res);
      return navigate("/worker/home")
    }
    catch(err){
      console.log(err);
      setError(err?.response?.data);
    }
  }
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
          <h1 className="text-xl font-semibold tracking-tight text-black">Local Hands</h1>
        </div>
        <Link to={"/"}>
        <button className="btn btn-sm btn-outline rounded-full px-4 bg-primary">
          Sign Up
        </button>
        </Link>
      </nav>

      {/* ===== Main Content ===== */}
      <div
        className="flex flex-col items-center justify-center flex-grow px-4 py-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="w-full max-w-md bg-base-200 rounded-xl shadow-xl shadow-neutral-900 p-8 space-y-6 backdrop-blur-md">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-primary">Welcome Back Worker</h2>
            <p className="text-sm opacity-70 mt-1">
              Sign in to continue with Local Hands
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="label">
                <span className="label-text font-medium">Email</span>
              </label>  
              <input
                type="email"
                placeholder="example@email.com"
                className="input input-bordered w-full rounded-xl focus:input-primary"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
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
                onChange={(e)=>setPassword(e.target.value)}
              />
              <div className="text-right mt-1">
                <a href="#" className="text-sm text-primary hover:underline">
                  Forgot password?
                </a>
              </div>
            </div>
            {error && (
              <div className="text-red-400 text-center text-sm font-medium">
                {error}
              </div>
            )}

            <button
              className="btn btn-primary w-full rounded-full mt-2"
              onClick={handleLogin}
            >
              Login
            </button>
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

        <p className="text-sm mt-6 text-black">
          Don’t have an account?{" "}
          <Link to={"/"} className="text-primary hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginWorker;
