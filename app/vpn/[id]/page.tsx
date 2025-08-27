// "use client";

// import React, { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { Download, Calendar, FileText, AlertCircle } from "lucide-react";
// import { getVpnIconComponent } from "@/helpers/getVpnIcon";

// type VpnDetails = {
//   id: string;
//   filename: string;
//   file_url: string;
//   description?: string;
//   created_at: string;
//   type_id: string;
//   type_name: string;
//   type_icon?: string;
//   type_created_at: string;
//   vpn_types: {
//     id: string;
//     name: string;
//     icon_url?: string;
//     created_at: string;
//   };
// };

// type Props = {
//   params: Promise<{
//     id: string;
//   }>;
// };

// const VpnPage = ({ params }: Props) => {
//   const [vpnDetails, setVpnDetails] = useState<VpnDetails | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [vpnId, setVpnId] = useState<string>("");
//   const router = useRouter();

//   useEffect(() => {
//     const getParams = async () => {
//       const resolvedParams = await params;
//       setVpnId(resolvedParams.id);
//     };
//     getParams();
//   }, [params]);

//   useEffect(() => {
//     if (!vpnId) return;

//     const fetchVpnDetails = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         const response = await fetch(`/api/vpn/configs/${vpnId}`);

//         if (!response.ok) {
//           const errorData = await response.json();
//           throw new Error(errorData.error || "Failed to fetch VPN details");
//         }

//         const data = await response.json();
//         setVpnDetails(data);
//       } catch (err: any) {
//         console.error("Error fetching VPN details:", err);
//         setError(err.message || "Failed to load VPN details");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchVpnDetails();
//   }, [vpnId]);

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading VPN details...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center max-w-md mx-auto p-6">
//           <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
//           <h2 className="text-2xl font-bold text-gray-800 mb-2">Error</h2>
//           <p className="text-gray-600 mb-4">{error}</p>
//           <button
//             onClick={handleBack}
//             className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
//           >
//             Go Back
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!vpnDetails) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-gray-600">VPN configuration not found</p>
//           <button
//             onClick={handleBack}
//             className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
//           >
//             Go Back
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <>
//       <script
//         async
//         src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8029502788802846"
//         crossOrigin="anonymous"
//       ></script>
//       <ins
//         className="adsbygoogle"
//         style={{ display: "block" }}
//         data-ad-client="ca-pub-8029502788802846"
//         data-ad-slot="9947981430"
//         data-ad-format="auto"
//         data-full-width-responsive="true"
//       ></ins>
//       <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
//       <div className="min-h-screen bg-gray-50">
//         {/* Header */}

//         {/* Main Content */}
//         <div className="max-w-4xl mx-auto px-4 py-8">
//           <div className="grid lg:grid-cols-3 gap-8">
//             {/* Main Details Card */}
//             <div className="lg:col-span-2">
//               <div className="bg-white rounded-xl shadow-sm border p-6">
//                 <div className="flex items-center mb-6 gap-5">
//                   {getVpnIconComponent(vpnDetails.type_name)}
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-800">
//                       {vpnDetails.type_name}
//                     </h2>
//                     <p className="text-gray-600">Configuration File</p>
//                   </div>
//                 </div>

//                 {/* Description */}
//                 {vpnDetails.description && (
//                   <div className="mb-6">
//                     <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
//                       <FileText className="h-5 w-5 mr-2" />
//                       Description
//                     </h3>
//                     <div className="bg-gray-50 rounded-lg p-4">
//                       <p className="text-gray-700 whitespace-pre-wrap">
//                         {vpnDetails.description}
//                       </p>
//                     </div>
//                   </div>
//                 )}

//                 {/* File Information */}
//                 <div className="mb-6">
//                   <h3 className="text-lg font-semibold text-gray-800 mb-3">
//                     File Information
//                   </h3>
//                   <div className="space-y-3">
//                     <div className="flex justify-between items-center py-2 border-b border-gray-100">
//                       <span className="text-gray-600">Filename:</span>
//                       <span className="font-medium text-gray-800">
//                         {vpnDetails.filename}
//                       </span>
//                     </div>
//                     <div className="flex justify-between items-center py-2 border-b border-gray-100">
//                       <span className="text-gray-600">Config ID:</span>
//                       <span className="font-mono text-sm text-gray-800">
//                         {vpnDetails.id}
//                       </span>
//                     </div>
//                     <div className="flex justify-between items-center py-2">
//                       <span className="text-gray-600">Type ID:</span>
//                       <span className="font-mono text-sm text-gray-800">
//                         {vpnDetails.type_id}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Sidebar */}
//             <div className="space-y-6">
//               {/* Quick Actions */}
//               <div className="bg-white rounded-xl shadow-sm border p-6">
//                 <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                   Quick Actions
//                 </h3>
//                 <div className="space-y-3">
//                   <a
//                     href={`${vpnDetails.file_url}`}
//                     download
//                     className="w-full flex items-center justify-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
//                   >
//                     <Download className="h-4 w-4 mr-2" />
//                     Download Config
//                   </a>
//                 </div>
//               </div>

//               {/* Timestamps */}
//               <div className="bg-white rounded-xl shadow-sm border p-6">
//                 <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
//                   <Calendar className="h-5 w-5 mr-2" />
//                   Timestamps
//                 </h3>
//                 <div className="space-y-4">
//                   <div>
//                     <p className="text-sm text-gray-600 mb-1">Config Created</p>
//                     <p className="text-sm font-medium text-gray-800">
//                       {formatDate(vpnDetails.created_at)}
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-sm text-gray-600 mb-1">Type Created</p>
//                     <p className="text-sm font-medium text-gray-800">
//                       {formatDate(vpnDetails.vpn_types.created_at)}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Type Information */}
//               <div className="bg-white rounded-xl shadow-sm border p-6">
//                 <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                   VPN Type
//                 </h3>
//                 <div className="flex items-center gap-5">
//                   {getVpnIconComponent(vpnDetails.type_name)}
//                   <div>
//                     <p className="font-medium text-gray-800">
//                       {vpnDetails.type_name}
//                     </p>
//                     <p className="text-sm text-gray-600">VPN Type</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default VpnPage;

"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Download,
  Calendar,
  FileText,
  AlertCircle,
  Clock,
  Lock,
} from "lucide-react";
import { getVpnIconComponent } from "@/helpers/getVpnIcon";

type VpnDetails = {
  id: string;
  filename: string;
  file_url: string;
  description?: string;
  created_at: string;
  type_id: string;
  type_name: string;
  type_icon?: string;
  type_created_at: string;
  scheduled_release_time?: string;
  is_released: boolean;
  is_available: boolean;
  time_until_release: number;
  release_time: string;
  vpn_types: {
    id: string;
    name: string;
    icon_url?: string;
    created_at: string;
  };
};

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const VpnPage = ({ params }: Props) => {
  const [vpnDetails, setVpnDetails] = useState<VpnDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [vpnId, setVpnId] = useState<string>("");
  const [currentTime, setCurrentTime] = useState(new Date());
  const router = useRouter();

  // Update time every second for countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const getParams = async () => {
      const resolvedParams = await params;
      setVpnId(resolvedParams.id);
    };
    getParams();
  }, [params]);

  useEffect(() => {
    if (!vpnId) return;

    const fetchVpnDetails = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`/api/vpn/configs/${vpnId}`);

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to fetch VPN details");
        }

        const data = await response.json();
        setVpnDetails(data);
      } catch (err: any) {
        console.error("Error fetching VPN details:", err);
        setError(err.message || "Failed to load VPN details");
      } finally {
        setLoading(false);
      }
    };

    fetchVpnDetails();
  }, [vpnId]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-GB", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };
  const formatCountdown = (milliseconds: number) => {
    if (milliseconds <= 0) return "Available now";

    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days}d ${hours % 24}h ${minutes % 60}m`;
    } else if (hours > 0) {
      return `${hours}h ${minutes % 60}m`;
    } else if (minutes > 0) {
      return `${minutes}m ${seconds % 60}s`;
    } else {
      return `${seconds}s`;
    }
  };

  const getRealTimeCountdown = () => {
    if (!vpnDetails || vpnDetails.is_available) return "Available now";

    const releaseTime = new Date(vpnDetails.release_time);
    const timeRemaining = releaseTime.getTime() - currentTime.getTime();

    return timeRemaining > 0 ? formatCountdown(timeRemaining) : "Available now";
  };

  const isCurrentlyAvailable = () => {
    if (!vpnDetails) return false;
    return (
      vpnDetails.is_available ||
      new Date(vpnDetails.release_time) <= currentTime
    );
  };

  const handleBack = () => {
    router.back();
  };

  const handleDownloadClick = () => {
    if (!isCurrentlyAvailable()) {
      alert(
        "This VPN configuration is not available for download yet. Please wait until the scheduled release time."
      );
      return;
    }

    // Proceed with download
    window.open(vpnDetails!.file_url, "_blank");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading VPN details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={handleBack}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!vpnDetails) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">VPN configuration not found</p>
          <button
            onClick={handleBack}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const available = isCurrentlyAvailable();

  return (
    <>
      <script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8029502788802846"
        crossOrigin="anonymous"
      ></script>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-8029502788802846"
        data-ad-slot="9947981430"
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>

      <div className="min-h-screen bg-gray-50">
        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Details Card */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center mb-6 gap-5">
                  <div className="relative">
                    {getVpnIconComponent(vpnDetails.type_name)}
                    {!available && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-90 rounded-full">
                        <Lock className="h-6 w-6 text-gray-500" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                      {vpnDetails.type_name}
                    </h2>
                    <p className="text-gray-600">Configuration File</p>
                    {/* Availability Status */}
                    <div className="mt-2">
                      {available ? (
                        <div className="flex items-center text-green-600 text-sm font-medium">
                          <Download className="h-4 w-4 mr-1" />
                          Available for Download
                        </div>
                      ) : (
                        <div className="flex items-center text-orange-600 text-sm font-medium">
                          <Clock className="h-4 w-4 mr-1" />
                          Releases in {getRealTimeCountdown()}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Release Information */}
                {vpnDetails.scheduled_release_time && (
                  <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="text-lg font-semibold text-blue-800 mb-2 flex items-center">
                      <Clock className="h-5 w-5 mr-2" />
                      Release Schedule
                    </h3>
                    <div className="text-sm text-blue-700">
                      <p>
                        <strong>Scheduled Release:</strong>{" "}
                        {formatDate(vpnDetails.scheduled_release_time)}
                      </p>
                      {!available && (
                        <p className="mt-1">
                          <strong>Time Remaining:</strong>{" "}
                          {getRealTimeCountdown()}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Description */}
                {vpnDetails.description && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                      <FileText className="h-5 w-5 mr-2" />
                      Description
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-gray-700 whitespace-pre-wrap">
                        {vpnDetails.description}
                      </p>
                    </div>
                  </div>
                )}

                {/* File Information */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">
                    File Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">Filename:</span>
                      <span className="font-medium text-gray-800">
                        {vpnDetails.filename}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">Config ID:</span>
                      <span className="font-mono text-sm text-gray-800">
                        {vpnDetails.id}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600">Type ID:</span>
                      <span className="font-mono text-sm text-gray-800">
                        {vpnDetails.type_id}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  {available ? (
                    <button
                      onClick={handleDownloadClick}
                      className="w-full flex items-center justify-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download Config
                    </button>
                  ) : (
                    <div className="w-full">
                      <button
                        disabled
                        className="w-full flex items-center justify-center bg-gray-300 text-gray-500 px-4 py-2 rounded-lg cursor-not-allowed mb-2"
                      >
                        <Lock className="h-4 w-4 mr-2" />
                        Download Locked
                      </button>
                      <div className="text-xs text-center text-gray-500">
                        Available in {getRealTimeCountdown()}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Timestamps */}
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Timestamps
                </h3>
                <div className="space-y-4">
                  {vpnDetails.scheduled_release_time && (
                    <div>
                      <p className="text-sm text-gray-600 mb-1">
                        Scheduled Release
                      </p>
                      <p className="text-sm font-medium text-gray-800">
                        {formatDate(vpnDetails.scheduled_release_time)}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Config Created</p>
                    <p className="text-sm font-medium text-gray-800">
                      {formatDate(vpnDetails.created_at)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Type Created</p>
                    <p className="text-sm font-medium text-gray-800">
                      {formatDate(vpnDetails.vpn_types.created_at)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Type Information */}
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  VPN Type
                </h3>
                <div className="flex items-center gap-5">
                  {getVpnIconComponent(vpnDetails.type_name)}
                  <div>
                    <p className="font-medium text-gray-800">
                      {vpnDetails.type_name}
                    </p>
                    <p className="text-sm text-gray-600">VPN Type</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VpnPage;
