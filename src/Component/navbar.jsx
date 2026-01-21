import React from "react";
import { Menu, Bell, Mail } from "lucide-react";
import logo from "./photos/logo.jpeg"
import pic from "./photos/pic.jpeg"
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-[#2563EB] flex items-center justify-between px-4 py-2 shadow">
      {/* Left Section - Logo and Menu */}
      
      <div className="flex items-center gap-4">

  <Link to="/">
        <img
          src={logo}
          alt="Logo"
          className="w-10 h-10 rounded-full"
        />
          </Link>
        <Menu className="text-white w-7 h-7" />
      </div>

      {/* Right Section - Icons and Profile */}
      <div className="flex items-center gap-4">
  <Mail className="text-white w-6 h-6 cursor-pointer" />
  <Bell className="text-white w-6 h-6 cursor-pointer" />

  <span className="text-white font-medium">
    Sampada Mishra
  </span>

  <Link to="/ID">
    <img
      src={pic}
      alt="Profile"
      className="w-8 h-8 rounded-full object-cover cursor-pointer hover:scale-105 transition-transform duration-200"
    />
  </Link>
</div>
    </nav>

    
  );
};

export default Navbar;