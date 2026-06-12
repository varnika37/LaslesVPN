import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import offer from "../assets/offer.jpeg";

function Pricing() {
  const plans = [
    {
      name: "Free Plan",
      price: "Free",
      active: false,
      features: [
        "Unlimited Bandwidth",
        "Encrypted Connection",
        "No Traffic Logs",
        "Works on All Devices",
      ],
    },
    {
      name: "Standard Plan",
      price: "$9 / mo",
      active: true,
      features: [
        "Unlimited Bandwidth",
        "Encrypted Connection",
        "No Traffic Logs",
        "Works on All Devices",
        "Connect Anywhere",
      ],
    },
    {
      name: "Premium Plan",
      price: "$12 / mo",
      active: false,
      features: [
        "Unlimited Bandwidth",
        "Encrypted Connection",
        "No Traffic Logs",
        "Works on All Devices",
        "Connect Anywhere",
        "Get New Features",
      ],
    },
  ];

  return (
    <section className="bg-[#FBFBFB] py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="text-center">
          <h2 className="text-[35px] font-bold text-[#0B132A]">Choose Your Plan</h2>
          <p className="text-[#4F5665] mt-5 max-w-xl mx-auto leading-8">
            Let's choose the package that is best for you and
            explore it happily and cheerfully.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mt-16 ">

          {plans.map((plan, index) => (
            <div
              key={index}
              className={` bg-[#F5F5F5] rounded-[12px] border-2 p-10 flex flex-col items-center transition-all duration-300
                hover:-translate-y-3 hover:border-[#F53838]
                ${
                  plan.active
                    ? "border-[#F53838] shadow-[0_20px_60px_rgba(245,56,56,0.10)]"
                    : "border-[#DDDDDD]"
                }
              `}
              >

              <img src={offer}  alt="Plan" className="w-28 h-28 object-contain"/>
              <h3 className="mt-8 text-xl font-semibold text-[#0B132A]">
                {plan.name}
              </h3>

              <div className="mt-8 space-y-5 w-full">

                {plan.features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3"
                  >
                    <FaCheckCircle className="text-[#2FAB73]" />

                    <span className="text-[#4F5665] text-sm">
                      {feature}
                    </span>
                  </div>
                ))}

              </div>

              <div className="flex-grow"></div>


              <h4 className="mt-12 text-3xl font-bold text-[#0B132A]">
                {plan.price}
              </h4>

              <button
                className={` mt-6 px-14 py-3 rounded-full font-semibold transition-all duration-300

                  ${
                    plan.active
                      ? "bg-[#F53838] text-white shadow-[0_15px_40px_rgba(245,56,56,0.35)]"
                      : "border-2 border-[#F53838] text-[#F53838] hover:bg-[#F53838] hover:text-white"
                  }
                `}
              >
                Select
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Pricing;