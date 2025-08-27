import Articles from "@/components/Articles";
import Hero from "@/components/Hero";
import VpnList from "@/components/VpnList";
import { getVpnList } from "@/lib/getVpnList";
import { ScheduledVpnConfig } from "@/types/vpn";

export default async function HomePage() {
  let vpnConfigs: ScheduledVpnConfig[] = [];
  let error = null;
  let isLoading = true;

  try {
    vpnConfigs = await getVpnList();
    isLoading = false;
  } catch (err) {
    error = err instanceof Error ? err.message : "Unknown error";
    isLoading = false;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 text-gray-800">
      <Hero />
      <VpnList vpnConfigs={vpnConfigs} isLoading={isLoading} error={error} />
      <Articles />
    </div>
  );
}
