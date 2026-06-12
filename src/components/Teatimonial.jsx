import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import { FaArrowLeft, FaArrowRight, FaStar } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function Testimonials() {
  const testimonials = [
    {
      name: "Viezh Robert",
      location: "Warsaw, Poland",
      rating: "4.5",
      image: "https://i.pravatar.cc/100?img=1",
      review:
        "Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems.",
    },
    {
      name: "Yessica Christy",
      location: "Shanxi, China",
      rating: "4.5",
      image: "https://i.pravatar.cc/100?img=5",
      review:
        "I like it because I like to travel far and still can connect with high speed.",
    },
    {
      name: "Kim Young Jou",
      location: "Seoul, South Korea",
      rating: "4.5",
      image: "https://i.pravatar.cc/100?img=8",
      review:
        "This is very unusual for my business that currently requires a virtual private network that has high security.",
    },
  ];

  return (
    <section className="bg-[#F8F8F8] pt-12 pb-40 relative">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-[35px] font-bold text-[#0B132A] leading-[50px]"> Trusted by Thousands of
            <br /> Happy Customer </h2>

          <p className="text-[#4F5665] mt-5 leading-8 max-w-xl mx-auto">
            These are the stories of our customers who have joined us
            with great pleasure when using this crazy feature.
          </p>
        </div>

        <div className="mt-16">

          <Swiper
            modules={[Navigation, Pagination]}
            slidesPerView={3}
            spaceBetween={30}
            pagination={{
              clickable: true,
            }}
            navigation={{
              prevEl: ".custom-prev",
              nextEl: ".custom-next",
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1200: {
                slidesPerView: 3,
              },
            }}
          >
            {testimonials.map((item, index) => (
              <SwiperSlide key={index}>
                <div
                  className={`
                    testimonial
                    bg-white
                    rounded-xl
                    p-8
                    border
                    h-[250px]
                    transition-all
                    duration-300
                    hover:scale-[1.03]
                    ${
                      index === 0
                        ? "border-[#F53838]"
                        : "border-[#DDDDDD]"
                    }
                  `}
                >

                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-4">
                      <img src={item.image} alt="" className="w-12 h-12 rounded-full object-cover"/>

                      <div>
                        <h4 className="font-bold text-[#0B132A]">
                          {item.name}
                        </h4>

                        <p className="text-sm text-[#4F5665]">
                          {item.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span>{item.rating}</span>
                      <FaStar className="text-[#FEA250]" />
                    </div>
                  </div>

                  <p className="mt-6 text-[#0B132A] leading-8">
                    "{item.review}"
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex justify-end gap-4 mt-10">

            <button className=" custom-prev w-14 h-14 rounded-full border-2 border-[#F53838] text-[#F53838]
                flex items-center justify-center hover:bg-[#F53838] hover:text-white transition-all"><FaArrowLeft />
            </button>

            <button className=" custom-next w-14 h-14 rounded-full bg-[#F53838] text-white flex items-center justify-center
                hover:scale-105 transition-all"><FaArrowRight />
            </button>

          </div>

        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 absolute left-0 right-0 -bottom-28">

        <div className=" bg-white rounded-2xl px-12 py-14 flex flex-col md:flex-row justify-between items-center
            gap-8 shadow-[0_20px_50px_rgba(0,0,0,0.10)]">
          <div>
            <h2 className="text-[35px] font-bold text-[#0B132A] leading-[50px]"> Subscribe Now for
              <br /> Get Special Features! </h2>

            <p className="text-[#4F5665] mt-4"> Let's subscribe with us and find the fun.</p>
          </div>

          <button className=" bg-[#F53838] text-white px-16 py-4 rounded-xl font-semibold shadow-[0_20px_40px_rgba(245,56,56,0.35)]
              hover:-translate-y-1 transition-all">Subscribe Now</button>
        </div>

      </div>

    </section>
  );
}

export default Testimonials;