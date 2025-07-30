"use client";
import { VpnConfig } from "@/app/admin/vpn/page";
import { getVpnIconComponent } from "@/helpers/getVpnIcon";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const VpnList = () => {
  const [vpnConfigs, setVpnConfigs] = useState<VpnConfig[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch("/api/vpn/configs")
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

  if (isLoading) {
    return (
      <div className="w-full flex justify-center items-center h-[500px]">
        Loading...
      </div>
    );
  }
  const renderItemsWithAds = () => {
    const items: any[] = [];

    vpnConfigs.forEach((vpn) => {
      items.push(
        <div
          key={`static-vpn-${vpn.id}`}
          className="bg-white rounded-lg shadow-md flex flex-col justify-between hover:shadow-xl transition-shadow"
        >
          <div className="flex flex-col items-center gap-4 p-4">
            <div className="flex justify-center">
              {getVpnIconComponent(vpn.type_name)}
            </div>
            <p className="font-medium text-lg text-blue-800">{vpn.type_name}</p>
            <p className="text-gray-600 text-sm mt-2">{vpn.description}</p>
          </div>
          <div className="p-4 pt-0">
            <Link
              href={`vpn/${vpn.id}`}
              className="w-full inline-block text-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition"
            >
              Download Config
            </Link>
          </div>
        </div>
      );
    });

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
