import axios from "axios";
import React, { useEffect, useState } from "react";
import BASE_URL from "../utils/constant";
import Shimmer from "./Shimmer";

const UserProfile = () => {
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
    } catch (err) {
      console.log(err);
    }
  };

  const handleCancel = () => {
    // if (user) {
    //   setAddress(user.address);
    //   setCity(user.city);
    //   setPincode(user.pincode);
    // }
    setIsEditing(false);
  };

  useEffect(() => {
    getProfile();
  }, []);

  if (!user) return <Shimmer />;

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
            {/* Address */}
            <div>
              <p className="text-gray-400 text-sm">Address</p>
              {isEditing ? (
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg p-2 bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  className="mt-1 w-full rounded-lg p-2 bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  className="mt-1 w-full rounded-lg p-2 bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                />
              ) : (
                <p className="text-white font-medium">{user.pincode}</p>
              )}
            </div>
            {/*Photo*/}
            <div>
              {isEditing && (
                <div>
                <p className="text-gray-400 text-sm">PhotoUrl</p>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg p-2 bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                />
                </div>
              )}
            </div>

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
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition-all duration-300"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </button>
            ) : (
              <>
                <button
                  className="px-5 py-2.5 bg-green-600 hover:bg-green-700 rounded-lg text-white font-medium transition-all duration-300"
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

export default UserProfile;
