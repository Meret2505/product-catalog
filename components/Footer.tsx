// import React from "react";

// type Props = {};

// const Footer = (props: Props) => {
//   return (
//     <footer className="mt-12 text-center text-sm text-gray-600 border-t pt-6">
//       <div className="space-x-4">
//         <a href="/privacy-policy" className="hover:underline">
//           Privacy Policy
//         </a>
//         <a href="/terms-conditions" className="hover:underline">
//           Terms & Conditions
//         </a>
//       </div>
//       <p className="mt-2">
//         &copy; {new Date().getFullYear()} VPN & News Hub. All rights reserved.
//       </p>
//     </footer>
//   );
// };

// export default Footer;

import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 py-6 text-center text-sm text-gray-600">
      <div className="container mx-auto px-4 space-x-6">
        <a href="/privacy" className="hover:text-blue-600 hover:underline">
          Privacy Policy
        </a>
        <a href="/terms" className="hover:text-blue-600 hover:underline">
          Terms & Conditions
        </a>
        <a href="/about" className="hover:text-blue-600 hover:underline">
          About
        </a>
        <a href="/contact" className="hover:text-blue-600 hover:underline">
          Contact Us
        </a>
      </div>
      <p className="mt-3">
        &copy; {new Date().getFullYear()} VPN Portal. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
