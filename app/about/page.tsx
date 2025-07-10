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
      <p className="mb-4 text-center">
        Our team consists of passionate technology enthusiasts, privacy
        advocates, and cybersecurity professionals. We believe that everyone
        deserves the right to a safe and open internet, regardless of their
        technical background or location. Our experts thoroughly research and
        test VPN services to ensure our recommendations are accurate,
        up-to-date, and trustworthy.
      </p>
      <p className="mb-4 text-center">
        VPN Portal was founded in 2024 in response to the growing need for
        reliable information about online privacy. With the increasing number of
        cyber threats, data breaches, and government surveillance, we saw a gap
        in the market for a resource that explains complex topics in simple
        terms. Our goal is to empower users to take control of their digital
        lives and protect their personal information online.
      </p>
      <p className="mb-4 text-center">
        We are committed to transparency and independence. Our reviews and
        articles are written without bias, and we do not accept payments for
        positive coverage. If you have questions, suggestions, or want to join
        our community, feel free to contact us anytime.
      </p>
      <p className="text-center text-gray-600 mt-8">
        Thank you for trusting VPN Portal as your guide to a safer, more private
        internet experience.
      </p>
    </main>
  );
};

export default About;
