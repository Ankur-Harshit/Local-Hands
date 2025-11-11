import axios from "axios";
import React, { useEffect, useState } from "react";
import BASE_URL from "../utils/constant";
import Shimmer from "./Shimmer";

const WorkerProfile = ({setShowSavedToast}) => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");

  const getProfile = async () => {
    try {
      const res = await axios.get(BASE_URL + "/profile", {
        withCredentials: true,
      });
      setUser(res.data.user);
      setAddress(res.data.user.address);
      setCity(res.data.user.city);
      setPincode(res.data.user.pincode);
      setPhotoUrl(res.data.user.photoUrl);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSave = async () => {
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        { address, city, pincode, photoUrl },
        { withCredentials: true }
      );
      setUser(res?.data?.data);
      setIsEditing(false);
      setShowSavedToast(true);
      setTimeout(() => setShowSavedToast(false), 5000);
      
    } catch (err) {
      console.log(err);
    }
  };

  const handleCancel = () => {
    if (user) {
      setAddress(user.address);
      setCity(user.city);
      setPincode(user.pincode);
      setPhotoUrl(user.photoUrl);
    }
    setIsEditing(false);
  };

  useEffect(() => {
    getProfile();
  }, []);

  if (!user) return <Shimmer />;

  return (
    <div className="min-h-screen bg-[#0d1117] flex justify-center items-center px-4 py-10">
      <div className="bg-[#1a1f24] border border-gray-800 rounded-2xl shadow-lg p-8 w-full max-w-3xl flex flex-col md:flex-row items-center gap-10 transition-all duration-300">
        {/* Left: Profile Image */}
        <div className="flex flex-col items-center md:items-start">
          <img
            src={user.photoUrl}
            alt="Profile"
            className="w-36 h-36 rounded-full object-cover border-2 border-[#00ff99] shadow-[0_0_15px_#00ff99]/30"
          />
          <h2 className="text-2xl font-semibold text-white mt-4">
            {user.firstName + " " + user.lastName}
          </h2>
          <p className="text-gray-400 text-sm">{user.email}</p>
        </div>

        {/* Right: Profile Details */}
        <div className="flex-1 text-gray-200 w-full space-y-4">
          <h3 className="text-xl font-semibold text-white border-b border-gray-700 pb-2">
            Profile Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Address */}
            <div>
              <p className="text-gray-400 text-sm">Address</p>
              {isEditing ? (
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg p-2 bg-[#0d1117] border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#00ff99]"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              ) : (
                <p className="text-white font-medium">{user.address}</p>
              )}
            </div>

            {/* City */}
            <div>
              <p className="text-gray-400 text-sm">City</p>
              {isEditing ? (
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg p-2 bg-[#0d1117] border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#00ff99]"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              ) : (
                <p className="text-white font-medium">{user.city}</p>
              )}
            </div>

            {/* Pincode */}
            <div>
              <p className="text-gray-400 text-sm">Pincode</p>
              {isEditing ? (
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg p-2 bg-[#0d1117] border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#00ff99]"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                />
              ) : (
                <p className="text-white font-medium">{user.pincode}</p>
              )}
            </div>

            {/* Photo URL */}
            {isEditing && (
              <div>
                <p className="text-gray-400 text-sm">Photo URL</p>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg p-2 bg-[#0d1117] border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#00ff99]"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                />
              </div>
            )}

            {/* Joined On */}
            <div>
              <p className="text-gray-400 text-sm">Joined On</p>
              <p className="text-white font-medium">{user.joined}</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="pt-6 flex gap-4">
            {!isEditing ? (
              <button
                className="px-5 py-2.5 bg-[#00ff99]/80 hover:bg-[#00ff99] rounded-lg text-black font-semibold transition-all duration-300"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </button>
            ) : (
              <>
                <button
                  className="px-5 py-2.5 bg-[#00ff99]/80 hover:bg-[#00ff99] rounded-lg text-black font-semibold transition-all duration-300"
                  onClick={handleSave}
                >
                  Save
                </button>
                <button
                  className="px-5 py-2.5 bg-gray-600 hover:bg-gray-700 rounded-lg text-white font-medium transition-all duration-300"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerProfile;
