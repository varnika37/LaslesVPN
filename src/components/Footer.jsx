import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

import logo from "../assets/logo.jpeg";

function Footer() {
  return (
    <footer className="bg-[#F8F8F8] pt-50 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <img src={logo} alt="LaslesVPN" className="h-10 object-contain"/>

            <p className="mt-6 text-[#4F5665] leading-8 max-w-sm"> <span className="font-semibold">
             LaslesVPN </span>{" "}
              is a private virtual network that has unique
              features and has high security.
            </p>

            <div className="flex items-center gap-5 mt-8">
              <div className=" w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer
                  hover:-translate-y-1 transition-all">
                <FaFacebookF className="text-[#F53838]" />
              </div>

              <div
                className=" w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer
                  hover:-translate-y-1 transition-all">
                <FaTwitter className="text-[#F53838]" />
              </div>

              <div
                className=" w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer
                  hover:-translate-y-1 transition-all">
                <FaInstagram className="text-[#F53838]" />
              </div>
            </div>
            <p className="mt-8 text-[#AFB5C0]"> ©2020 LaslesVPN </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
            <div><h3 className="text-[#0B132A] font-bold text-lg mb-6"> Product </h3>
              <ul className="space-y-4 text-[#4F5665]">
                <li className="hover:text-[#F53838] cursor-pointer transition"> Download </li>
                <li className="hover:text-[#F53838] cursor-pointer transition"> Pricing </li>
                <li className="hover:text-[#F53838] cursor-pointer transition"> Locations </li>
                <li className="hover:text-[#F53838] cursor-pointer transition"> Server </li>
                <li className="hover:text-[#F53838] cursor-pointer transition"> Countries </li>
                <li className="hover:text-[#F53838] cursor-pointer transition"> Blog </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[#0B132A] font-bold text-lg mb-6"> Engage </h3>
              <ul className="space-y-4 text-[#4F5665]">
                <li className="hover:text-[#F53838] cursor-pointer transition"> LaslesVPN? </li>
                <li className="hover:text-[#F53838] cursor-pointer transition"> FAQ </li>
                <li className="hover:text-[#F53838] cursor-pointer transition"> Tutorials </li>
                <li className="hover:text-[#F53838] cursor-pointer transition"> About Us </li>
                <li className="hover:text-[#F53838] cursor-pointer transition"> Privacy Policy </li>
                <li className="hover:text-[#F53838] cursor-pointer transition"> Terms of Service </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[#0B132A] font-bold text-lg mb-6"> Earn Money </h3>
              <ul className="space-y-4 text-[#4F5665]">
                <li className="hover:text-[#F53838] cursor-pointer transition"> Affiliate </li>
                <li className="hover:text-[#F53838] cursor-pointer transition"> Become Partner </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;