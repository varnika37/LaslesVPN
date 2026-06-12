import React from "react";
import heroImage from "../assets/hero.jpeg";

function Hero() {
  return (
    <section className="bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div>
            <h1 className="text-[52px] leading-[72px] font-bold text-[#0B132A]"> Want anything to be <br />
              easy with <span className="font-extrabold">LaslesVPN.</span> </h1>

            <p className="mt-8 text-[#4F5665] text-lg leading-8 max-w-xl">
              Provide a network for all your needs with ease and fun using<span className="font-semibold">
              LaslesVPN </span> discover interesting features from us.</p>

            <button
              className="mt-12 bg-[#F53838] text-white font-semibold px-16 py-4 rounded-xl
               shadow-[0_20px_40px_rgba(245,56,56,0.35)] hover:-translate-y-1 hover:shadow-[0_25px_50px_rgba(245,56,56,0.45)]
               transition-all duration-300"> Get Started
            </button>
          </div>

          <div className="flex justify-center lg:justify-end">
            <img src={heroImage} alt="Hero Illustration" className=" w-full max-w-[560px] object-contain animate-float"/>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;