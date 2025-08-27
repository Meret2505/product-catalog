"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Clock,
  Download,
  Trash2,
  Calendar,
  CheckCircle,
  CheckSquare,
  Square,
  AlertTriangle,
} from "lucide-react";
import Cookies from "js-cookie";

interface ScheduledVpnConfig {
  id: string;
  filename: string;
  file_url: string;
  description?: string;
  created_at: string;
  type_name: string;
  scheduled_release_time?: string;
  is_released: boolean;
}

const AdminScheduledVpnDashboard = () => {
  const [vpnConfigs, setVpnConfigs] = useState<ScheduledVpnConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "released" | "pending">("all");

  // 🔽 Bulk Delete State
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedConfigs, setSelectedConfigs] = useState<Set<string>>(
    new Set()
  );
  const [bulkDeleteLoading, setBulkDeleteLoading] = useState(false);

  useEffect(() => {
    fetchConfigs();
  }, []);

  const fetchConfigs = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/vpn/configs");
      const data = await response.json();
      setVpnConfigs(data);
    } catch (error) {
      console.error("Error fetching configs:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Single Delete
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this VPN config?")) return;
    const token = Cookies.get("token");
    try {
      const response = await fetch(`/api/vpn/configs?id=${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setVpnConfigs((prev) => prev.filter((config) => config.id !== id));
        setSelectedConfigs((prev) => {
          const newSet = new Set(prev);
          newSet.delete(id);
          return newSet;
        });
      } else {
        alert("Failed to delete VPN config");
      }
    } catch (error) {
      console.error("Error deleting config:", error);
      alert("Error deleting VPN config");
    }
  };

  // ✅ Force Release
  const handleForceRelease = async (id: string) => {
    if (!confirm("Force release this VPN config now?")) return;

    try {
      const response = await fetch("/api/vpn/force-release", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${Cookies.get("token")}`,
        },
        body: JSON.stringify({ id }),
      });

      if (response.ok) {
        fetchConfigs();
      } else {
        alert("Failed to force release");
      }
    } catch (error) {
      console.error("Error force releasing:", error);
      alert("Error force releasing VPN config");
    }
  };

  // 🕒 Format Date & Time
  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  // 🏷 Status Badge
  const getStatusBadge = (config: ScheduledVpnConfig) => {
    if (config.is_released) {
      return (
        <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
          <CheckCircle className="h-3 w-3 mr-1" />
          Released
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
          <Clock className="h-3 w-3 mr-1" />
          Pending
        </span>
      );
    }
  };

  // 🔍 Filtered Configs
  const filteredConfigs = vpnConfigs.filter((config) => {
    switch (filter) {
      case "released":
        return config.is_released;
      case "pending":
        return !config.is_released;
      default:
        return true;
    }
  });

  // 🔁 Toggle Select Mode
  const toggleSelectMode = () => {
    setIsSelectMode(!isSelectMode);
    setSelectedConfigs(new Set());
  };

  // ✅ Toggle individual selection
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

  // ✅ Select/Deselect All
  const toggleSelectAll = () => {
    if (selectedConfigs.size === filteredConfigs.length) {
      setSelectedConfigs(new Set());
    } else {
      setSelectedConfigs(new Set(filteredConfigs.map((c) => c.id)));
    }
  };

  // 🗑 Bulk Delete
  const handleBulkDelete = async () => {
    if (selectedConfigs.size === 0) {
      alert("Please select at least one config to delete.");
      return;
    }

    const confirmDelete = confirm(
      `Are you sure you want to delete ${selectedConfigs.size} selected config(s)? This action cannot be undone.`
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

      setVpnConfigs((prev) => prev.filter((c) => !selectedConfigs.has(c.id)));
      setSelectedConfigs(new Set());
      setIsSelectMode(false);

      alert(
        `✅ Successfully deleted ${
          data.deletedCount || selectedConfigs.size
        } config(s)`
      );
    } catch (err: any) {
      alert(`❌ Error: ${err.message}`);
      console.error(err);
    } finally {
      setBulkDeleteLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Scheduled VPN Dashboard
          </h1>
          <p className="text-gray-600 mt-1 text-sm">
            Manage scheduled VPN releases
          </p>
        </div>
        <Link
          href="/admin/vpn/create"
          className="w-full sm:w-auto bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition flex items-center justify-center"
        >
          <Calendar className="h-4 w-4 mr-2" />
          Create New
        </Link>
      </div>

      {/* Bulk Actions Bar */}
      {filteredConfigs.length > 0 && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg border">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="flex items-center space-x-3 flex-wrap">
              <button
                onClick={toggleSelectMode}
                className={`flex items-center px-3 py-1.5 rounded-md text-sm transition ${
                  isSelectMode
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                <CheckSquare className="h-4 w-4 mr-1.5" />
                {isSelectMode ? "Exit Select" : "Select Mode"}
              </button>

              {isSelectMode && (
                <>
                  <button
                    onClick={toggleSelectAll}
                    className="flex items-center text-sm text-blue-600 hover:text-blue-800"
                  >
                    {selectedConfigs.size === filteredConfigs.length ? (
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
                    {selectedConfigs.size} selected
                  </span>
                </>
              )}
            </div>

            {isSelectMode && selectedConfigs.size > 0 && (
              <button
                onClick={handleBulkDelete}
                disabled={bulkDeleteLoading}
                className={`flex items-center px-4 py-2 bg-red-600 text-white rounded-md text-sm transition hover:bg-red-700 min-w-fit ${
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
                  : `Delete (${selectedConfigs.size})`}
              </button>
            )}
          </div>
        </div>
      )}

      {/* ⚠️ Warning Banner */}
      {isSelectMode && selectedConfigs.size > 0 && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-2">
          <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
          <p className="text-xs sm:text-sm text-yellow-800">
            Warning: Bulk deletion will permanently remove selected configs and
            their files.
          </p>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="mb-6 overflow-x-auto pb-2">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-max min-w-full sm:min-w-max">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition whitespace-nowrap ${
              filter === "all"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            All ({vpnConfigs.length})
          </button>
          <button
            onClick={() => setFilter("released")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition whitespace-nowrap ${
              filter === "released"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Released ({vpnConfigs.filter((c) => c.is_released).length})
          </button>
          <button
            onClick={() => setFilter("pending")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition whitespace-nowrap ${
              filter === "pending"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Pending ({vpnConfigs.filter((c) => !c.is_released).length})
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mb-8">
        <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
          <div className="p-2 bg-blue-100 rounded-lg w-10 h-10 mx-auto mb-2 flex items-center justify-center">
            <Calendar className="h-5 w-5 text-blue-600" />
          </div>
          <p className="text-xs text-gray-600">Total</p>
          <p className="text-lg font-bold text-gray-900">{vpnConfigs.length}</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
          <div className="p-2 bg-green-100 rounded-lg w-10 h-10 mx-auto mb-2 flex items-center justify-center">
            <CheckCircle className="h-5 w-5 text-green-600" />
          </div>
          <p className="text-xs text-gray-600">Released</p>
          <p className="text-lg font-bold text-gray-900">
            {vpnConfigs.filter((c) => c.is_released).length}
          </p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
          <div className="p-2 bg-yellow-100 rounded-lg w-10 h-10 mx-auto mb-2 flex items-center justify-center">
            <Clock className="h-5 w-5 text-yellow-600" />
          </div>
          <p className="text-xs text-gray-600">Pending</p>
          <p className="text-lg font-bold text-gray-900">
            {vpnConfigs.filter((c) => !c.is_released).length}
          </p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
          <div className="p-2 bg-purple-100 rounded-lg w-10 h-10 mx-auto mb-2 flex items-center justify-center">
            <Download className="h-5 w-5 text-purple-600" />
          </div>
          <p className="text-xs text-gray-600">Next Release</p>
          <p className="text-xs font-medium text-gray-900 leading-tight">
            {(() => {
              const nextRelease = vpnConfigs
                .filter((c) => !c.is_released && c.scheduled_release_time)
                .sort(
                  (a, b) =>
                    new Date(a.scheduled_release_time!).getTime() -
                    new Date(b.scheduled_release_time!).getTime()
                )[0];

              return nextRelease
                ? new Date(
                    nextRelease.scheduled_release_time!
                  ).toLocaleDateString()
                : "None";
            })()}
          </p>
        </div>
      </div>

      {/* List: Table (Desktop) or Cards (Mobile) */}
      {filteredConfigs.length === 0 ? (
        <div className="text-center py-12">
          <Clock className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No configurations found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredConfigs.map((config) => (
            <div
              key={config.id}
              className="bg-white rounded-lg shadow-sm border p-4 relative"
            >
              {/* Mobile Checkbox */}
              {isSelectMode && (
                <div className="absolute top-3 right-3">
                  <input
                    type="checkbox"
                    checked={selectedConfigs.has(config.id)}
                    onChange={() => toggleConfigSelection(config.id)}
                    className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500"
                  />
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                {/* Left: Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    {getStatusBadge(config)}
                  </div>
                  <h3 className="font-medium text-gray-900 text-sm sm:text-base truncate">
                    {config.filename}
                  </h3>
                  {config.description && (
                    <p className="text-gray-500 text-xs sm:text-sm mt-1 line-clamp-2">
                      {config.description}
                    </p>
                  )}
                  <div className="mt-3 space-y-2 text-xs text-gray-600">
                    <div>
                      <strong>Type:</strong> {config.type_name}
                    </div>
                    <div>
                      <strong>Scheduled:</strong>{" "}
                      {config.scheduled_release_time
                        ? formatDateTime(config.scheduled_release_time)
                        : "Immediate"}
                    </div>
                    <div>
                      <strong>Created:</strong>{" "}
                      {formatDateTime(config.created_at)}
                    </div>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex flex-col gap-2 min-w-fit">
                  {!config.is_released && (
                    <button
                      onClick={() => handleForceRelease(config.id)}
                      className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-green-100 text-green-700 rounded text-xs hover:bg-green-200 transition"
                    >
                      <CheckCircle className="h-3.5 w-3.5" />
                      Force Release
                    </button>
                  )}
                  <Link
                    href={`/vpn/${config.id}`}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-blue-100 text-blue-700 rounded text-xs hover:bg-blue-200 transition"
                  >
                    <Download className="h-3.5 w-3.5" />
                    View
                  </Link>
                  <button
                    onClick={() => handleDelete(config.id)}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-red-100 text-red-700 rounded text-xs hover:bg-red-200 transition"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          onClick={fetchConfigs}
          className="flex-1 sm:flex-none bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition text-sm"
        >
          Refresh
        </button>
        <button
          onClick={() => {
            fetch("/api/vpn/upload-scheduled-configs", { method: "PUT" })
              .then(() => {
                alert("Release check completed");
                fetchConfigs();
              })
              .catch(console.error);
          }}
          className="flex-1 sm:flex-none bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition text-sm"
        >
          Check Releases
        </button>
      </div>
    </div>
  );
};

export default AdminScheduledVpnDashboard;
