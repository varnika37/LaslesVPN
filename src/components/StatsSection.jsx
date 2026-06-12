import React from "react";
import { FaUser, FaMapMarkerAlt, FaServer } from "react-icons/fa";

function StatsSection() {
  return (
    <section className="bg-[#F8F8F8] pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className=" bg-white rounded-[12px] shadow-[0_30px_80px_rgba(13,16,37,0.06)] py-10 px-6">
          <div className="grid md:grid-cols-3">

            <div className="flex items-center justify-center gap-6 py-6">
              <div className="w-[55px] h-[55px] rounded-full bg-[#FFECEC] flex items-center justify-center">
                <FaUser className="text-[#F53838] text-lg"/></div>
              <div>
                <h3 className="text-[25px] font-bold text-[#0B132A]"> 90+ </h3>
                <p className="text-[#4F5665] text-[18px]"> Users </p>
              </div>
            </div>

            <div className=" flex items-center justify-center gap-6 py-6 border-x border-[#EEEFF2]">
              <div className=" w-[55px] h-[55px] rounded-full bg-[#FFECEC] flex items-center justify-center">
                <FaMapMarkerAlt className="text-[#F53838] text-lg"/></div>
              <div><h3 className="text-[25px] font-bold text-[#0B132A]"> 30+ </h3>
                <p className="text-[#4F5665] text-[18px]"> Locations </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-6 py-6">
              <div className=" w-[55px] h-[55px] rounded-full bg-[#FFECEC] flex items-center justify-center">
                <FaServer className="text-[#F53838] text-lg"/></div>
              <div>
                <h3 className="text-[25px] font-bold text-[#0B132A]"> 50+ </h3>
                <p className="text-[#4F5665] text-[18px]"> Servers </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default StatsSection;