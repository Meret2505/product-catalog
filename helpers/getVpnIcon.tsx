import React from "react";

export const ExpressVpnIcon = () => (
  <svg viewBox="0 0 100 100" className="w-12 h-12">
    <rect width="100" height="100" rx="15" fill="#DA3940" />
    <path d="M30 30L70 30L70 70L30 70Z" fill="white" />
    <path d="M40 40L60 40L60 60L40 60Z" fill="#DA3940" />
  </svg>
);

export const NordVpnIcon = () => (
  <svg viewBox="0 0 100 100" className="w-12 h-12">
    <rect width="100" height="100" rx="15" fill="#4687FF" />
    <path d="M50 20L80 50L50 80L20 50Z" fill="white" />
    <path d="M50 35L65 50L50 65L35 50Z" fill="#4687FF" />
  </svg>
);

export const SurfsharkIcon = () => (
  <svg viewBox="0 0 100 100" className="w-12 h-12">
    <rect width="100" height="100" rx="15" fill="#2B8CE5" />
    <path d="M30 40L50 30L70 40L50 50Z" fill="white" />
    <path d="M30 60L50 50L70 60L50 70Z" fill="white" />
  </svg>
);

export const CyberGhostIcon = () => (
  <svg viewBox="0 0 100 100" className="w-12 h-12">
    <rect width="100" height="100" rx="15" fill="#5CC0F0" />
    <circle cx="50" cy="50" r="30" fill="white" />
    <circle cx="50" cy="50" r="15" fill="#5CC0F0" />
    <circle cx="35" cy="35" r="5" fill="white" />
  </svg>
);

export const PIAIcon = () => (
  <svg viewBox="0 0 100 100" className="w-12 h-12">
    <rect width="100" height="100" rx="15" fill="#3DB56D" />
    <path d="M30 30L70 30L70 50L30 50Z" fill="white" />
    <path d="M30 50L70 50L70 70L30 70Z" fill="white" />
  </svg>
);

export const ProtonVpnIcon = () => (
  <svg viewBox="0 0 100 100" className="w-12 h-12">
    <rect width="100" height="100" rx="15" fill="#6D4BFF" />
    <path d="M30 30L70 30L50 70Z" fill="white" />
  </svg>
);

export const NpvTunnelIcon = () => (
  <svg viewBox="0 0 100 100" className="w-12 h-12">
    <rect width="100" height="100" rx="15" fill="#E64A19" />
    <path d="M30 35L50 35L65 50L50 65L30 65L45 50Z" fill="white" />
  </svg>
);

export const InvizibleProIcon = () => (
  <svg viewBox="0 0 100 100" className="w-12 h-12">
    <rect width="100" height="100" rx="15" fill="#7B68EE" />
    <circle cx="50" cy="50" r="25" fill="white" opacity="0.3" />
    <circle cx="50" cy="50" r="10" fill="white" />
  </svg>
);

export const getVpnIconComponent = (vpnName: string) => {
  switch (vpnName.toLowerCase()) {
    case "wireguard":
      return <ExpressVpnIcon />;
    case "npvtunnel":
      return <NordVpnIcon />;
    case "surfshark":
      return <SurfsharkIcon />;
    case "cyberghost":
      return <CyberGhostIcon />;
    case "private internet access":
      return <PIAIcon />;
    case "protonvpn":
      return <ProtonVpnIcon />;
    case "npv tunnel":
      return <NpvTunnelIcon />;
    case "invizible pro: tor & firewall":
      return <InvizibleProIcon />;
    default:
      return <div className="w-12 h-12 bg-gray-200 rounded-full" />;
  }
};
