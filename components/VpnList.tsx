// "use client";
// import { VpnConfig } from "@/app/admin/vpn/page";
// import { getVpnIconComponent } from "@/helpers/getVpnIcon";
// import Link from "next/link";
// import React, { useEffect, useState } from "react";

// const VpnList = () => {
//   const [vpnConfigs, setVpnConfigs] = useState<VpnConfig[]>([]);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     setIsLoading(true);
//     fetch("/api/vpn/configs")
//       .then((res) => res.json())
//       .then((data) => {
//         setVpnConfigs(data);
//         setIsLoading(false);
//       })
//       .catch((error) => {
//         console.error("Error fetching VPN configs:", error);
//         setIsLoading(false);
//       });
//   }, []);

//   console.log("VPN Configs:", vpnConfigs);

//   if (isLoading) {
//     return (
//       <div className="w-full flex justify-center items-center h-[500px]">
//         Loading...
//       </div>
//     );
//   }
//   const renderItemsWithAds = () => {
//     const items: any[] = [];

//     vpnConfigs.forEach((vpn) => {
//       items.push(
//         <div
//           key={`static-vpn-${vpn.id}`}
//           className="bg-white rounded-lg shadow-md flex flex-col justify-between hover:shadow-xl transition-shadow"
//         >
//           <div className="flex flex-col items-center gap-4 p-4">
//             <div className="flex justify-center">
//               {getVpnIconComponent(vpn.type_name)}
//             </div>
//             <p className="font-medium text-lg text-blue-800">{vpn.type_name}</p>
//             <p className="text-gray-600 text-sm mt-2">{vpn.description}</p>
//           </div>
//           <div className="p-4 pt-0">
//             <Link
//               href={`vpn/${vpn.id}`}
//               className="w-full inline-block text-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition"
//             >
//               Download Config
//             </Link>
//           </div>
//         </div>
//       );
//     });

//     return items;
//   };

//   return (
//     <section className="container mx-auto px-4 py-10" id="vpn-list-section">
//       <h2 className="text-3xl font-bold text-blue-700 mb-6 border-b pb-2 border-blue-300">
//         Available VPNS
//       </h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {renderItemsWithAds()}
//       </div>
//     </section>
//   );
// };

// export default VpnList;

"use client";
import { getVpnIconComponent } from "@/helpers/getVpnIcon";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Clock, Download, Lock } from "lucide-react";
import { ScheduledVpnConfig, VpnConfig } from "@/types/vpn";

// Extended VpnConfig type with scheduling fields
interface VpnListProps {
  vpnConfigs: ScheduledVpnConfig[];
  isLoading: boolean;
  error: string | null;
}

const VpnList = ({ vpnConfigs, isLoading, error }: VpnListProps) => {
  if (isLoading) {
    return (
      <div className="w-full flex justify-center items-center h-[500px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading VPN configurations...</p>
        </div>
      </div>
    );
  }

  const renderItemsWithAds = () => {
    const items: any[] = [];

    vpnConfigs?.forEach((vpn) => {
      items.push(
        <div
          key={`scheduled-vpn-${vpn.id}`}
          className={`bg-white rounded-lg shadow-md flex flex-col justify-between hover:shadow-xl transition-all duration-300 
          `}
        >
          <div className="flex flex-col items-center gap-4 p-4">
            <div className="flex justify-center relative">
              {getVpnIconComponent(vpn.type_name)}
            </div>
            <div className="text-center">
              <p className="font-medium text-lg text-blue-800">
                {vpn.type_name}
              </p>
              <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                {vpn.description}
              </p>
            </div>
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
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-blue-700 border-b pb-2 border-blue-300">
          Available VPNS
        </h2>
      </div>

      {error ? (
        <section className="container mx-auto px-4 py-10">
          <h2 className="text-3xl font-bold text-blue-700 mb-6 border-b pb-2 border-blue-300">
            Available VPNS
          </h2>
          <div className="text-red-600 text-center py-12">
            Error loading VPN list: {error}
          </div>
        </section>
      ) : vpnConfigs.length === 0 ? (
        <div className="text-center py-12">
          <Clock className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">
            No VPN configurations available yet.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Check back soon for new releases!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {renderItemsWithAds()}
        </div>
      )}
    </section>
  );
};

export default VpnList;
