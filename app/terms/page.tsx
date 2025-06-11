// app/terms-conditions/page.tsx (or pages/terms-conditions.tsx if using pages directory)

import React from "react";

const TermsConditions = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 text-gray-800 px-4 py-2">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Terms & Conditions
      </h1>

      <p className="mb-4">
        Welcome to VPN & News Hub! These Terms and Conditions ("Terms") govern
        your use of our website and services. By accessing or using our website,
        you agree to comply with and be bound by these Terms.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3">
        1. Use of the Website
      </h2>
      <p className="mb-4">
        You agree to use the website only for lawful purposes and in a way that
        does not infringe the rights of, restrict, or inhibit anyone else's use
        and enjoyment of the website.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3">
        2. Intellectual Property
      </h2>
      <p className="mb-4">
        All content, trademarks, logos, and intellectual property on this
        website are owned by or licensed to VPN & News Hub. You may not copy,
        modify, distribute, or reproduce any content without our prior written
        consent.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3">
        3. Downloads and External Links
      </h2>
      <p className="mb-4">
        The website may provide downloadable files and links to external sites.
        We are not responsible for the content, accuracy, or safety of these
        external resources.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3">
        4. Limitation of Liability
      </h2>
      <p className="mb-4">
        VPN & News Hub is provided "as is" without warranties of any kind. We do
        not guarantee the accuracy or reliability of any information on the
        website and will not be liable for any damages arising from your use of
        the site.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3">5. Changes to Terms</h2>
      <p className="mb-4">
        We reserve the right to update or change these Terms at any time. The
        updated Terms will be posted on this page with a new effective date.
        Your continued use of the website after changes constitute your
        acceptance of the new Terms.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3">6. Contact Us</h2>
      <p className="mb-4">
        If you have any questions about these Terms, please contact us at{" "}
        <a
          href="mailto:support@vpnnews.example"
          className="text-blue-600 underline"
        >
          jumayewmeret9@gmail.com
        </a>
        .
      </p>

      <p className="text-sm text-gray-500 mt-10 text-center">
        &copy; {new Date().getFullYear()} VPN & News Hub. All rights reserved.
      </p>
    </main>
  );
};

export default TermsConditions;
