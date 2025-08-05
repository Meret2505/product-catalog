export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 text-gray-800 px-4 py-2">
      <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
      <p className="mb-2">
        Effective Date: <strong>June 11, 2025</strong>
      </p>
      <p className="mb-4">
        Welcome to <strong>VPN & News Hub</strong>. Your privacy is important to
        us. This privacy policy explains what personal data we collect and how
        we use it when you visit our website{" "}
        <code>vpn-portal-alpha.vercel.app</code>.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">
        1. Information We Collect
      </h2>
      <ul className="list-disc list-inside mb-4">
        <li>
          <strong>Personal Information:</strong> such as your email address if
          you contact us.
        </li>
        <li>
          <strong>Log Data:</strong> your IP address, browser type, device
          information, and pages visited.
        </li>
        <li>
          <strong>Cookies:</strong> we use cookies to improve user experience
          and analyze traffic.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-2">
        2. How We Use Your Information
      </h2>
      <ul className="list-disc list-inside mb-4">
        <li>Provide and maintain our services.</li>
        <li>Monitor website usage and improve performance.</li>
        <li>Display relevant ads via Google AdSense.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-2">
        3. Third-Party Services
      </h2>
      <p className="mb-4">
        We use <strong>Google AdSense</strong> to serve ads on our website.
        Google may use cookies and web beacons to personalize the ads you see.
        <br />
        Learn more:{" "}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          How Google uses information from sites or apps that use our services
        </a>
        <br />
        Manage your preferences:{" "}
        <a
          href="https://adssettings.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          Ads Settings
        </a>
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">4. Cookies</h2>
      <p className="mb-4">
        Cookies are small files stored on your device. You can instruct your
        browser to refuse all cookies or to indicate when a cookie is being
        sent. Disabling cookies may affect the functionality of our website.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">
        5. Children’s Privacy
      </h2>
      <p className="mb-4">
        Our site is not directed at children under the age of 13. We do not
        knowingly collect personal data from children.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">
        6. Changes to This Policy
      </h2>
      <p className="mb-4">
        We may update our Privacy Policy from time to time. Changes will be
        posted on this page with an updated effective date.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">7. Contact Us</h2>
      <p className="mb-4">
        If you have any questions about this policy, you can contact us at:{" "}
        <br />
        ✉️{" "}
        <a href="https://t.me/vpnportalalpha_support">
          @vpnportalalpha_support
        </a>
      </p>
    </div>
  );
}
