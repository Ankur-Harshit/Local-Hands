import axios from "axios";
import React, { useEffect, useState } from "react";
import BASE_URL from "../utils/constant";
import Shimmer from "./Shimmer";

const UserProfile = () => {
  const [user, setUser] = useState();
  const getProfile = async ()=>{
    try{
      const res = await axios.get(BASE_URL+"/profile", {
        withCredentials: true,
      });
      console.log(res);
      setUser(res?.data?.user);
    }
    catch(err){
      console.log(err);
    }
  }
  useEffect(()=>{
    getProfile()
  }, []);
  if(!user || user.length===0) return(<div><Shimmer /></div>)
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex justify-center items-center p-6">
      <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl p-8 w-full max-w-3xl flex flex-col md:flex-row items-center gap-10">
        {/* Left: Profile Image */}
        <div className="flex flex-col items-center md:items-start">
          <img
            src={user.photoUrl}
            alt="Profile"
            className="w-40 h-40 rounded-full object-cover border-4 border-white/20 shadow-md"
          />
          <h2 className="text-2xl font-semibold text-white mt-4">
            {user.firstName + " " + user.lastName}
          </h2>
          <p className="text-gray-400 text-sm">{user.email}</p>
        </div>

        {/* Right: Details */}
        <div className="flex-1 text-gray-200 w-full space-y-4">
          <h3 className="text-xl font-semibold text-white border-b border-white/10 pb-2">
            Profile Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-400 text-sm">Address</p>
              <p className="text-white font-medium">{user.address}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">City</p>
              <p className="text-white font-medium">{user.city}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Pincode</p>
              <p className="text-white font-medium">{user.pincode}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Joined On</p>
              <p className="text-white font-medium">{user.joined}</p>
            </div>
          </div>

          <div className="pt-6">
            <button className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition-all duration-300">
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
