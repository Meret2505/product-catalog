import React from "react";

const About = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 text-gray-800 px-4 py-2">
      <h1 className="text-3xl font-bold mb-6 text-center">About VPN Portal</h1>
      <p className="mb-4 text-lg text-center">
        VPN Portal is dedicated to helping users make informed decisions about
        online privacy and security. Our mission is to provide clear, unbiased
        information about VPN services, privacy tools, and internet safety for
        users in English-speaking countries and beyond.
      </p>
      <p className="mb-4 text-center">We offer:</p>
      <ul className="list-disc list-inside mb-4 max-w-2xl mx-auto">
        <li>Expert reviews and comparisons of top VPN providers</li>
        <li>Step-by-step guides for setting up and using VPNs</li>
        <li>Latest news and updates on internet privacy</li>
        <li>
          Resources to help you browse the web safely and without restrictions
        </li>
      </ul>
      <p className="text-center text-gray-600 mt-8">
        Our team is passionate about digital freedom and security. We strive to
        keep our content accurate, up-to-date, and accessible to everyone.
      </p>
    </main>
  );
};

export default About;
