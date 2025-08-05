import React from "react";

const Contact = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 text-gray-800 px-4 py-2">
      <h1 className="text-3xl font-bold mb-6 text-center">Contact Us</h1>

      <p className="mb-4 text-center text-lg">
        If you have any questions, suggestions, or feedback, feel free to reach
        out to us.
      </p>

      <p className="text-center text-blue-600 underline text-lg">
        <a href="https://t.me/vpnportalalpha_support">
          @vpnportalalpha_support
        </a>
      </p>

      <p className="mt-8 text-center text-gray-500 text-sm">
        We aim to respond to all inquiries within 24-48 hours.
      </p>
    </main>
  );
};

export default Contact;
