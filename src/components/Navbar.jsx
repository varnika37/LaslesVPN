import React from "react";
import logo from "../assets/logo.jpeg";

function Navbar() {
  return (
    <header className="w-full bg-[#F8F8F8]">
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 py-8 flex items-center justify-between">
        
        <div className="flex items-center">
          <img src={logo} alt="LaslesVPN" className="h-9 object-contain"/>
        </div>

        <ul className="hidden md:flex items-center gap-12 text-[15px] text-[#4F5665]">
          <li><a href="#" className="hover:text-[#F53838] transition duration-300"> About </a></li>
          <li><a href="#" className="hover:text-[#F53838] transition duration-300"> Features </a></li>
          <li><a href="#" className="hover:text-[#F53838] transition duration-300" > Pricing </a></li>
          <li><a href="#" className="hover:text-[#F53838] transition duration-300"> Testimonials </a></li>
          <li><a href="#" className="hover:text-[#F53838] transition duration-300"> Help </a></li>
        </ul>

        <div className="flex items-center gap-8">
          <button className="font-medium text-[#0B132A] hover:text-[#F53838] transition"> Sign In </button>
          <button className="border border-[#F53838] text-[#F53838] px-10 py-3 rounded-full font-medium hover:bg-[#F53838]
            hover:text-white hover:shadow-[0_10px_30px_rgba(245,56,56,0.3)] transition-all duration-300"> Sign Up</button>
        </div>

      </nav>
    </header>
  );
}

export default Navbar;