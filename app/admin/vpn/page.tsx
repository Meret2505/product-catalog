"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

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

export default function AdminVpnPage() {
  const [vpnConfigs, setVpnConfigs] = useState<VpnConfig[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetch("https://vpn-backend-5zr0.onrender.com/vpn/list")
      .then((res) => res.json())
      .then((data) => setVpnConfigs(data));
  }, []);

  const handleDelete = async (id: number) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this config?"
    );
    if (!confirmDelete) return;
    const token = Cookies.get("token");
    try {
      const res = await fetch(
        `https://vpn-backend-5zr0.onrender.com/vpn/config/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error("Failed to delete config");

      // Remove deleted item from UI
      setVpnConfigs((prev) => prev.filter((config) => config.id !== id));
    } catch (err) {
      alert("Error deleting config");
      console.error(err);
    }
  };

  return (
    <div>
      <div className="w-full flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold mb-4">VPN Configurations</h1>
        <button
          onClick={() => router.push("/admin/vpn/create")}
          className="mb-6 bg-blue-600 text-white px-4 py-2 rounded-md transition"
        >
          Create New VPN
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {vpnConfigs.map((config) => (
          <div
            key={config.id}
            className="border p-4 rounded flex items-center justify-between"
          >
            <div>
              <p className="font-semibold">{config.type.name}</p>
              <a
                href={`https://vpn-backend-5zr0.onrender.com/vpn/download/${config.fileUrl
                  .split("/")
                  .pop()}`}
                className="text-sm text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded transition"
                download
                title={`Download ${config.type.name} Config`}
              >
                Download Config
              </a>
            </div>
            <img
              src={`https://vpn-backend-5zr0.onrender.com${config.type.iconUrl}`}
              alt={config.type.name}
              className="w-10 h-10 object-contain"
            />
            <button
              onClick={() => handleDelete(config.id)}
              className="text-red-500 hover:text-red-700 text-xl font-bold"
              aria-label="Delete"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
