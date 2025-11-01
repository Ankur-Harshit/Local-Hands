const UserSetting = ()=>{
    return (
        <div>
              <h2 className="text-3xl font-semibold mb-6 text-white/90">
                Settings ⚙️
              </h2>
              <div className="flex flex-col gap-4 max-w-md">
                <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-3 rounded-lg hover:scale-[1.02] transition">
                  Change Password
                </button>
                <button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white p-3 rounded-lg hover:scale-[1.02] transition">
                  Manage Notifications
                </button>
                <button className="bg-gradient-to-r from-red-500 to-rose-600 text-white p-3 rounded-lg hover:scale-[1.02] transition">
                  Delete Account
                </button>
              </div>
            </div>
    )
}
export default UserSetting;