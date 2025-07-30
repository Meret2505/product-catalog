"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

export type VpnConfig = {
  created_at: string;
  file_url: string;
  filename: string;
  id: string;
  type_id: string;
  type_name: string;
  description?: string;
  vpn_types: {
    name: string;
  };
};

export default function AdminVpnPage() {
  const [vpnConfigs, setVpnConfigs] = useState<VpnConfig[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/vpn/configs")
      .then((res) => res.json())
      .then((data) => setVpnConfigs(data));
  }, []);

  const handleDelete = async (id: string) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this config?"
    );
    if (!confirmDelete) return;
    const token = Cookies.get("token");
    try {
      const res = await fetch(`/api/vpn/configs?id=${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to delete config");

      // Remove deleted item from UI
      setVpnConfigs((prev) => prev.filter((config) => config.id !== id));
    } catch (err) {
      alert("Error deleting config");
      console.error(err);
    }
  };
  console.log(vpnConfigs);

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
              <p className="font-semibold">{config.type_name}</p>
              {config.description && (
                <p className="text-sm text-gray-600 mb-3 p-2 bg-gray-50 rounded">
                  {config.description}
                </p>
              )}
              <a
                href={`${config.file_url}`}
                className="text-sm text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded transition"
                download
                title={`Download ${config.type_name} Config`}
              >
                Download Config
              </a>
            </div>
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
