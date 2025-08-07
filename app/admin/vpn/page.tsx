"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { Trash2, CheckSquare, Square, AlertTriangle } from "lucide-react";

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
  const [selectedConfigs, setSelectedConfigs] = useState<Set<string>>(
    new Set()
  );
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [bulkDeleteLoading, setBulkDeleteLoading] = useState(false);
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

      // Remove from selected configs if it was selected
      setSelectedConfigs((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    } catch (err) {
      alert("Error deleting config");
      console.error(err);
    }
  };

  // Toggle selection mode
  const toggleSelectMode = () => {
    setIsSelectMode(!isSelectMode);
    setSelectedConfigs(new Set());
  };

  // Handle individual config selection
  const toggleConfigSelection = (configId: string) => {
    setSelectedConfigs((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(configId)) {
        newSet.delete(configId);
      } else {
        newSet.add(configId);
      }
      return newSet;
    });
  };

  // Select/Deselect all configs
  const toggleSelectAll = () => {
    if (selectedConfigs.size === vpnConfigs.length) {
      setSelectedConfigs(new Set());
    } else {
      setSelectedConfigs(new Set(vpnConfigs.map((config) => config.id)));
    }
  };

  // Handle bulk delete
  const handleBulkDelete = async () => {
    if (selectedConfigs.size === 0) {
      alert("Please select configs to delete");
      return;
    }

    const confirmDelete = confirm(
      `Are you sure you want to delete ${selectedConfigs.size} selected configs? This action cannot be undone.`
    );

    if (!confirmDelete) return;

    setBulkDeleteLoading(true);
    const token = Cookies.get("token");

    try {
      const res = await fetch("/api/vpn/configs", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          action: "bulk_delete",
          ids: Array.from(selectedConfigs),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to delete configs");
      }

      // Remove deleted configs from UI
      setVpnConfigs((prev) =>
        prev.filter((config) => !selectedConfigs.has(config.id))
      );

      // Reset selection
      setSelectedConfigs(new Set());
      setIsSelectMode(false);

      alert(`Successfully deleted ${data.deleted_count} configs`);
    } catch (err: any) {
      alert(`Error deleting configs: ${err.message}`);
      console.error(err);
    } finally {
      setBulkDeleteLoading(false);
    }
  };

  console.log(vpnConfigs);

  return (
    <div>
      {/* Header */}
      <div className="w-full flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold mb-4">VPN Configurations</h1>
        <div className="flex space-x-3">
          <button
            onClick={() => router.push("/admin/vpn/create")}
            className="mb-6 bg-blue-600 text-white px-4 py-2 rounded-md transition hover:bg-blue-700"
          >
            Create New VPN
          </button>
        </div>
      </div>

      {/* Bulk Actions Bar */}
      {vpnConfigs.length > 0 && (
        <div className="mb-4 flex justify-between items-center p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleSelectMode}
              className={`flex items-center px-3 py-2 rounded-md transition ${
                isSelectMode
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              <CheckSquare className="h-4 w-4 mr-2" />
              {isSelectMode ? "Exit Select Mode" : "Select Mode"}
            </button>

            {isSelectMode && (
              <>
                <button
                  onClick={toggleSelectAll}
                  className="flex items-center text-sm text-blue-600 hover:text-blue-800"
                >
                  {selectedConfigs.size === vpnConfigs.length ? (
                    <>
                      <Square className="h-4 w-4 mr-1" />
                      Deselect All
                    </>
                  ) : (
                    <>
                      <CheckSquare className="h-4 w-4 mr-1" />
                      Select All
                    </>
                  )}
                </button>

                <span className="text-sm text-gray-600">
                  {selectedConfigs.size} of {vpnConfigs.length} selected
                </span>
              </>
            )}
          </div>

          {/* Bulk Delete Button */}
          {isSelectMode && selectedConfigs.size > 0 && (
            <button
              onClick={handleBulkDelete}
              disabled={bulkDeleteLoading}
              className={`flex items-center px-4 py-2 bg-red-600 text-white rounded-md transition hover:bg-red-700 ${
                bulkDeleteLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {bulkDeleteLoading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              ) : (
                <Trash2 className="h-4 w-4 mr-2" />
              )}
              {bulkDeleteLoading
                ? "Deleting..."
                : `Delete Selected (${selectedConfigs.size})`}
            </button>
          )}
        </div>
      )}

      {/* Warning for bulk delete */}
      {isSelectMode && selectedConfigs.size > 0 && (
        <div className="mb-4 flex items-center p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <AlertTriangle className="h-5 w-5 text-yellow-600 mr-2" />
          <p className="text-sm text-yellow-800">
            Warning: Bulk deletion will permanently remove selected configs and
            their files.
          </p>
        </div>
      )}

      {/* Configs Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {vpnConfigs.map((config) => (
          <div
            key={config.id}
            className={`border p-4 rounded flex items-center justify-between transition-all ${
              isSelectMode && selectedConfigs.has(config.id)
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200"
            }`}
          >
            <div className="flex items-center space-x-3">
              {/* Selection Checkbox */}
              {isSelectMode && (
                <button
                  onClick={() => toggleConfigSelection(config.id)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  {selectedConfigs.has(config.id) ? (
                    <CheckSquare className="h-5 w-5" />
                  ) : (
                    <Square className="h-5 w-5" />
                  )}
                </button>
              )}

              <div>
                <p className="font-semibold">{config.type_name}</p>
                {config.description && (
                  <p className="text-sm text-gray-600 mb-2 p-2 bg-gray-50 rounded">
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
            </div>

            {/* Individual Delete Button */}
            {!isSelectMode && (
              <button
                onClick={() => handleDelete(config.id)}
                className="text-red-500 hover:text-red-700 text-xl font-bold"
                aria-label="Delete"
              >
                &times;
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {vpnConfigs.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <p className="text-lg">No VPN configurations found.</p>
          <button
            onClick={() => router.push("/admin/vpn/create")}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Create Your First VPN
          </button>
        </div>
      )}
    </div>
  );
}
