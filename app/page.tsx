import Articles from "@/components/Articles";
import Hero from "@/components/Hero";
import VpnList from "@/components/VpnList";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 text-gray-800">
      <Hero />
      <VpnList />
      <Articles />
    </div>
  );
}
