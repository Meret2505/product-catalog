// "use client";
// import React, { useEffect, useState } from "react";

// type Props = {};

// const Hero = (props: Props) => {
//   const [timeLeft, setTimeLeft] = useState(3600);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
//     }, 1000);

//     return () => clearInterval(interval);
//   }, []);

//   const formatTime = (seconds: number) => {
//     const mins = Math.floor(seconds / 60)
//       .toString()
//       .padStart(2, "0");
//     const secs = (seconds % 60).toString().padStart(2, "0");
//     return `${mins}:${secs}`;
//   };

//   return (
//     <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-center py-10 rounded shadow-lg">
//       <h1 className="text-3xl font-bold mb-2">Welcome to Our VPN & News Hub</h1>
//       <p className="text-xl">Next refresh will be in: {formatTime(timeLeft)}</p>
//     </div>
//   );
// };

// export default Hero;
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
          Welcome to Our <br />
          <span className="text-yellow-300">VPN & News Hub</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl font-light mb-8">
          Next update available in:
          <span className="block mt-2 text-2xl sm:text-3xl font-semibold">
            {formatTime(timeLeft)}
          </span>
        </p>
        <button
          className="mt-4 inline-block px-8 py-3 bg-white text-indigo-700 font-semibold rounded-full shadow-lg hover:shadow-xl hover:bg-gray-100 transform hover:-translate-y-1 animate-bounce transition duration-300 "
          onClick={scrollToVpnList}
        >
          Explore VPNS
        </button>
      </div>
    </section>
  );
};

export default Hero;
