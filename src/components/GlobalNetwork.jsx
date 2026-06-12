import React from "react";
import map from "../assets/map.jpeg";
import amazon from "../assets/amazon.jpeg";
import discord from "../assets/discord.jpeg";
import netflix from "../assets/netflix.jpeg";
import spotify from "../assets/spotify.jpeg";

function GlobalNetwork() {
  return (
    <section className="bg-[#F5F5F5] py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-[35px] font-bold text-[#0B132A] leading-[50px]">
            Huge Global Network
            <br />
            of Fast VPN
          </h2>

          <p className="mt-5 text-[#4F5665] max-w-xl mx-auto leading-8">
            See LaslesVPN everywhere to make it easier for you when
            you move locations.
          </p>
        </div>

        <div className="mt-20 flex justify-center">
          <img src={map} alt="Global Network" className="w-full max-w-10xl object-contain"/>
        </div>

<div className="mt-20 mb-0">
  <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-20">
    
    <img
      src={netflix}
      alt="Netflix"
      className="logo h-20 object-contain"
    />

    <img
      src={amazon}
      alt="Amazon"
      className="logo h-35 object-contain"
    />

    <img
      src={discord}
      alt="Discord"
      className="logo h-16 object-contain"
    />

    <img
      src={spotify}
      alt="Spotify"
      className="logo h-15 object-contain"
    />

  </div>
</div>

      </div>
    </section>
  );
}

export default GlobalNetwork;