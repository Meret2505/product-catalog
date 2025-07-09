"use client";
import { getVpnIconComponent } from "@/helpers/getVpnIcon";
import React, { useEffect, useState } from "react";

type VpnType = {
  id: number;
  name: string;
  iconUrl: string;
};

type VpnConfig = {
  id: number;
  type: VpnType;
  fileUrl: string;
};

const VpnList = () => {
  // --- DYNAMIC BACKEND FETCH (commented for AdSense approval) ---
  /*
  const [vpnConfigs, setVpnConfigs] = useState<VpnConfig[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch("https://vpn-backend-5zr0.onrender.com/vpn/list")
      .then((res) => res.json())
      .then((data) => {
        setVpnConfigs(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching VPN configs:", error);
        setIsLoading(false);
      });
  }, []);

  console.log("VPN Configs:", vpnConfigs);
  */
  // --- END DYNAMIC BACKEND FETCH ---

  // Static VPN info for AdSense approval
  const staticVpns = [
    {
      id: 1,
      name: "ExpressVPN",
      iconUrl: "/vpn-icons/expressvpn.jpg",
      description:
        "ExpressVPN is known for its blazing-fast speeds, strong security, and easy-to-use apps. It’s a great choice for streaming, privacy, and bypassing geo-restrictions.",
      review:
        "Our tests show ExpressVPN consistently delivers top performance and reliability.",
      configAvailable: false,
    },
    {
      id: 2,
      name: "NordVPN",
      iconUrl: "/vpn-icons/nordvpn.png",
      description:
        "NordVPN offers robust privacy features, a large server network, and affordable plans. It’s ideal for users who value security and anonymity.",
      review:
        "NordVPN stands out for its advanced security and user-friendly interface.",
      configAvailable: false,
    },
    {
      id: 3,
      name: "Surfshark",
      iconUrl: "/vpn-icons/surfshark.jpg",
      description:
        "Surfshark allows unlimited devices, making it perfect for families. It’s budget-friendly and offers strong privacy protections.",
      review:
        "Surfshark is a great value VPN with impressive features for the price.",
      configAvailable: false,
    },
    {
      id: 4,
      name: "CyberGhost",
      iconUrl: "/vpn-icons/cyberghost.png",
      description:
        "CyberGhost is user-friendly and offers dedicated streaming servers, strong privacy protections, and a large server network for fast, stable connections.",
      review:
        "CyberGhost is a top choice for streaming and privacy, especially for beginners.",
      configAvailable: false,
    },
    {
      id: 5,
      name: "Private Internet Access",
      iconUrl: "/vpn-icons/pia.png",
      description:
        "PIA is known for its transparency, customizable security settings, and proven no-logs policy. It’s great for privacy-conscious users and supports streaming and torrenting.",
      review:
        "PIA offers advanced features and affordable plans for power users.",
      configAvailable: false,
    },
    {
      id: 6,
      name: "ProtonVPN",
      iconUrl: "/vpn-icons/protonvpn.png",
      description:
        "ProtonVPN is developed by CERN scientists, offers a strong focus on privacy, and has a free plan. It’s open-source and ideal for users who want maximum transparency.",
      review:
        "ProtonVPN impresses with its security, open-source apps, and free tier.",
      configAvailable: false,
    },
  ];

  // Remove isLoading check since only static VPNs are shown

  // Render item or ad at interval
  const renderItemsWithAds = () => {
    const items: any[] = [];

    // Show static VPNs first for AdSense
    staticVpns.forEach((vpn) => {
      items.push(
        <div
          key={`static-vpn-${vpn.id}`}
          className="bg-white rounded-lg shadow-md flex flex-col justify-between hover:shadow-xl transition-shadow"
        >
          <div className="flex flex-col items-center gap-4 p-4">
            {/* <img
              src={vpn.iconUrl}
              alt={vpn.name}
              className="w-12 h-12 object-contain"
            /> */}
            <div className="flex justify-center">
              {getVpnIconComponent(vpn.name)}
            </div>
            <p className="font-medium text-lg text-blue-800">{vpn.name}</p>
            <p className="text-gray-600 text-sm mt-2">{vpn.description}</p>
            <p className="text-gray-500 text-xs italic mt-1">{vpn.review}</p>
          </div>
          <div className="p-4 pt-0">
            {vpn.configAvailable ? (
              <a
                href={`/vpn-configs/${vpn.name.toLowerCase()}.ovpn`}
                download
                className="w-full inline-block text-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition"
              >
                Download Config
              </a>
            ) : (
              <button
                className="w-full inline-block text-center bg-gray-400 text-white py-2 px-4 rounded-md cursor-not-allowed opacity-70"
                disabled
                title="Config coming soon!"
              >
                Download Config (Coming Soon)
              </button>
            )}
          </div>
        </div>
      );
    });

    // --- DYNAMIC VPN RENDERING (commented for AdSense approval) ---
    /*
    // Then show dynamic VPNs from API
    vpnConfigs.forEach((config, index) => {
      items.push(
        <div
          key={`vpn-${config.id}`}
          className="bg-white rounded-lg shadow-md flex flex-col justify-between hover:shadow-xl transition-shadow"
        >
          <div className="flex flex-col items-center gap-4 p-4">
            <img
              src={`${config.type.iconUrl}`}
              alt={config.type.name}
              className="w-12 h-12 object-contain"
            />
            <p className="font-medium text-lg text-blue-800">
              {config.type.name}
            </p>
          </div>
          <div className="p-4 pt-0">
            <a
              href={`${config.fileUrl}`}
              download
              className="w-full inline-block text-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition"
            >
              Download Config
            </a>
          </div>
        </div>
      );
    });
    */
    // --- END DYNAMIC VPN RENDERING ---

    return items;
  };

  return (
    <section className="container mx-auto px-4 py-10" id="vpn-list-section">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 border-b pb-2 border-blue-300">
        Available VPNS
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {renderItemsWithAds()}
      </div>
    </section>
  );
};

export default VpnList;
