import Articles from "@/components/Articles";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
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
    </div>
  );
}
