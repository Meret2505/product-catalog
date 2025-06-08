// import Articles from "@/components/Articles";
// import Footer from "@/components/Footer";
// import Hero from "@/components/Hero";
// import VpnList from "@/components/VpnList";

// export default function HomePage() {
//   return (
//     <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 text-gray-800 p-4 sm:p-6 space-y-12">
//       {/* AdSense */}
//       <div className="bg-white border shadow-md rounded p-4 text-center">
//         <p className="text-gray-500 italic">Google AdSense Placeholder</p>
//       </div>
//       <Hero />
//       <VpnList />
//       <Articles />
//       <Footer />
//     </div>
//   );
// }

import Articles from "@/components/Articles";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import VpnList from "@/components/VpnList";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 text-gray-800">
      {/* AdSense Placeholder */}
      <div className="container mx-auto px-4 py-6">
        <div className="bg-white border shadow-md rounded-lg p-6 text-center text-gray-500 italic font-medium">
          Advertisement Area (Google AdSense)
        </div>
      </div>

      <Hero />
      <VpnList />
      <Articles />
      <Footer />
    </div>
  );
}
