"use client";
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
  const [vpnConfigs, setVpnConfigs] = useState<VpnConfig[]>([]);

  useEffect(() => {
    fetch("https://vpn-backend-5zr0.onrender.com/vpn/list")
      .then((res) => res.json())
      .then((data) => setVpnConfigs(data));
  }, []);

  // Render item or ad at interval
  const renderItemsWithAds = () => {
    const items: any[] = [];
    const AD_INTERVAL = 4; // Show an ad every 4 items

    vpnConfigs.forEach((config, index) => {
      // Push the item
      items.push(
        <div
          key={`vpn-${config.id}`}
          className="bg-white rounded-lg shadow-md flex flex-col justify-between hover:shadow-xl transition-shadow"
        >
          <div className="flex flex-col items-center gap-4 p-4">
            <img
              src={`https://vpn-backend-5zr0.onrender.com${config.type.iconUrl}`}
              alt={config.type.name}
              className="w-12 h-12 object-contain"
            />
            <p className="font-medium text-lg text-blue-800">
              {config.type.name}
            </p>
          </div>
          <div className="p-4 pt-0">
            <a
              href={`https://vpn-backend-5zr0.onrender.com/vpn/download/${config.fileUrl
                .split("/")
                .pop()}`}
              download
              className="w-full inline-block text-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition"
            >
              Download Config
            </a>
          </div>
        </div>
      );

      // Insert ad after every AD_INTERVAL items
      if ((index + 1) % AD_INTERVAL === 0 && index !== vpnConfigs.length - 1) {
        const adIndex = index / AD_INTERVAL;
        items.push(
          <div
            key={`ad-${adIndex}`}
            className="bg-white border shadow-md rounded-lg p-4 text-center"
          >
            {/* Placeholder for AdSense */}
            <p className="text-gray-500 italic">Google AdSense Banner</p>
            <div className="mt-2 w-full h-60 bg-gray-200 rounded flex items-center justify-center">
              <span className="text-sm text-gray-400">Ad Unit Placeholder</span>
            </div>
          </div>
        );
      }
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

// "use client";
// import React, { useEffect, useState } from "react";

// type VpnType = {
//   id: number;
//   name: string;
//   iconUrl: string;
// };

// type VpnConfig = {
//   id: number;
//   type: VpnType;
//   fileUrl: string;
// };
// const mockVpnConfigs: VpnConfig[] = [
//   {
//     id: 1,
//     type: {
//       id: 1,
//       name: "OpenVPN",
//       iconUrl: "/openvpn.png",
//     },
//     fileUrl: "/file.json",
//   },
//   {
//     id: 2,
//     type: {
//       id: 2,
//       name: "WireGuard",
//       iconUrl: "/wg.png",
//     },
//     fileUrl: "/file.json",
//   },
//   {
//     id: 3,
//     type: {
//       id: 1,
//       name: "OpenVPN",
//       iconUrl: "/openvpn.png",
//     },
//     fileUrl: "/file.json",
//   },
//   {
//     id: 4,
//     type: {
//       id: 3,
//       name: "WireGuard",
//       iconUrl: "/wg.png",
//     },
//     fileUrl: "/file.json",
//   },
//   {
//     id: 5,
//     type: {
//       id: 1,
//       name: "OpenVPN",
//       iconUrl: "/openvpn.png",
//     },
//     fileUrl: "/files/openvpn-config3.ovpn",
//   },
// ];
// const VpnList = () => {
//   const [vpnConfigs, setVpnConfigs] = useState<VpnConfig[]>([]);

//   useEffect(() => {
//     fetch("http://localhost:3000/vpn/list")
//       .then((res) => res.json())
//       .then((data) => setVpnConfigs(data));
//   }, []);

//   // Render item or ad at interval
//   const renderItemsWithAds = () => {
//     const items: any[] = [];
//     const AD_INTERVAL = 4; // Show an ad every 4 items

//     mockVpnConfigs.forEach((config, index) => {
//       // Push the item
//       items.push(
//         <div
//           key={`vpn-${config.id}`}
//           className="bg-white rounded-lg shadow-md flex flex-col justify-between hover:shadow-xl transition-shadow"
//         >
//           <div className="flex flex-col items-center gap-4 p-4">
//             <img
//               src={`http://localhost:3000${config.type.iconUrl}`}
//               alt={config.type.name}
//               className="w-12 h-12 object-contain"
//             />
//             <p className="font-medium text-lg text-blue-800">
//               {config.type.name}
//             </p>
//           </div>
//           <div className="p-4 pt-0">
//             <a
//               href={`http://localhost:3000/vpn/download/${config.fileUrl
//                 .split("/")
//                 .pop()}`}
//               download
//               className="w-full inline-block text-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition"
//             >
//               Download Config
//             </a>
//           </div>
//         </div>
//       );

//       // Insert ad after every AD_INTERVAL items
//       if ((index + 1) % AD_INTERVAL === 0 && index !== vpnConfigs.length - 1) {
//         const adIndex = index / AD_INTERVAL;
//         items.push(
//           <div
//             key={`ad-${adIndex}`}
//             className="bg-white border shadow-md rounded-lg p-4 text-center"
//           >
//             {/* Placeholder for AdSense */}
//             <p className="text-gray-500 italic">Google AdSense Banner</p>
//             <div className="mt-2 w-full h-60 bg-gray-200 rounded flex items-center justify-center">
//               <span className="text-sm text-gray-400">Ad Unit Placeholder</span>
//             </div>
//           </div>
//         );
//       }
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
