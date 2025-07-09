"use client";
import React, { useEffect, useState } from "react";

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour in seconds

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };
  const scrollToVpnList = () => {
    const vpnSection = document.getElementById("vpn-list-section");
    if (vpnSection) {
      vpnSection.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section className="relative bg-gradient-to-br from-indigo-600 via-purple-500 to-pink-500 text-white py-24 px-6 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-200">
          Welcome to VPN Portal
          <br />
          <span className="text-yellow-300">
            Your Guide to Secure Internet Browsing
          </span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl font-light mb-8">
          VPN Portal helps you choose the best VPN for your needs with expert
          reviews, easy-to-follow guides, and the latest news in online privacy
          and security. Whether you're new to VPNs or a seasoned user, our
          resources are designed to help you browse the internet safely,
          privately, and without restrictions.
        </p>
        <p className="text-base sm:text-lg md:text-xl font-light mb-8">
          Discover top VPN providers, compare features, and stay informed with
          our up-to-date articles. Start your journey to a safer internet today!
        </p>
        <button
          className="mt-4 inline-block px-8 py-3 bg-white text-indigo-700 font-semibold rounded-full shadow-lg hover:shadow-xl hover:bg-gray-100 transform hover:-translate-y-1 animate-bounce transition duration-300 "
          onClick={scrollToVpnList}
        >
          Explore VPNs
        </button>
      </div>
    </section>
  );
};

export default Hero;
