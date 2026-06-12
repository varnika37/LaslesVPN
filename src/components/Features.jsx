import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import featureImage from "../assets/features.jpeg";

function Features() {
  const features = [
    "Powerfull online protection.",
    "Internet without borders.",
    "Supercharged VPN",
    "No specific time limits.",
  ];

  return (
    <section className="bg-[#F8F8F8] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <div className="flex justify-center">
            <img src={featureImage} alt="Features" className=" w-full max-w-[520px] object-contain hover:scale-105
             transition-all duration-500"/>
          </div>

          <div>
            <h2 className="text-[35px] leading-[50px] font-bold text-[#0B132A] max-w-md">
              We Provide Many Features You Can Use
            </h2>
            <p className="mt-5 text-[#4F5665] leading-8 max-w-lg">
              You can explore the features that we provide with fun
              and have their own functions each feature.
            </p>
            <div className="mt-8 space-y-5">
              {features.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <FaCheckCircle className=" text-[#2FAB73] text-[20px] shrink-0"/>
                  <span className="text-[#4F5665] text-[15px]">{item} </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Features;