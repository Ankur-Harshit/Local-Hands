import { useState } from "react";

const Navbar = ()=>{
    const [menuOpen, setMenuOpen] = useState(false);
    return(
        <div>
            {/* NAVBAR */}
      <nav className="flex items-center justify-between px-6 py-4 bg-black/40 backdrop-blur-md fixed w-full z-50">
        <div className="flex items-center gap-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/5968/5968705.png"
            alt="logo"
            className="w-8 h-8"
          />
          <h1 className="text-2xl font-semibold tracking-tight">LocalHands</h1>
        </div>

        {/* Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl font-bold"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 text-lg">
          <button className="hover:text-blue-400">My Profile</button>
          <button className="hover:text-blue-400">Help</button>
          <button className="hover:text-blue-400">Contact Us</button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-black/70 backdrop-blur-lg flex flex-col items-center py-4 space-y-4 z-40">
          <button className="hover:text-blue-400 text-lg">My Profile</button>
          <button className="hover:text-blue-400 text-lg">Help</button>
          <button className="hover:text-blue-400 text-lg">Contact Us</button>
        </div>
      )}
        </div>
    )
}
export default Navbar;