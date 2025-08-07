"use client";

import { useState, useEffect } from "react";
import Cookies from "js-cookie";

interface VpnType {
  id: string;
  name: string;
  description?: string;
  icon_url?: string;
  created_at: string;
}

export default function VpnTypesList() {
  const [vpnTypes, setVpnTypes] = useState<VpnType[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // Fetch VPN types
  useEffect(() => {
    const fetchTypes = async () => {
      try {
        setLoading(true);
        const accessToken = Cookies.get("token");

        if (!accessToken) {
          throw new Error("Access token not found in cookies");
        }

        const res = await fetch("/api/vpn/types", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (!res.ok) throw new Error("Failed to fetch types");

        const data = await res.json();
        setVpnTypes(data);
      } catch (err: any) {
        setNotification({
          message: err.message || "Failed to load types",
          type: "error",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchTypes();
  }, []);

  // Delete VPN type
  const handleDelete = async (id: string, name: string) => {
    if (
      !confirm(
        `Are you sure you want to delete "${name}"? This will also delete all associated VPN configurations.`
      )
    ) {
      return;
    }

    try {
      setDeleteLoading(id);
      const accessToken = Cookies.get("token");

      if (!accessToken) {
        throw new Error("Access token not found in cookies");
      }

      const res = await fetch(`/api/vpn/types?id=${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to delete VPN type");
      }

      // Remove from local state
      setVpnTypes((prev) => prev.filter((type) => type.id !== id));

      setNotification({
        message: "VPN type deleted successfully!",
        type: "success",
      });

      // Clear notification after 3 seconds
      setTimeout(() => setNotification(null), 3000);
    } catch (err: any) {
      setNotification({
        message: err.message || "Failed to delete VPN type",
        type: "error",
      });

      // Clear error notification after 5 seconds
      setTimeout(() => setNotification(null), 5000);
    } finally {
      setDeleteLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-8 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading VPN types...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">VPN Types</h1>
          <button
            onClick={() => (window.location.href = "/admin/vpn/types/create")}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200"
          >
            Create New Type
          </button>
        </div>

        {/* Notification */}
        {notification && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              notification.type === "success"
                ? "bg-green-100 border border-green-400 text-green-700"
                : "bg-red-100 border border-red-400 text-red-700"
            }`}
          >
            <div className="flex justify-between items-center">
              <span>{notification.message}</span>
              <button
                onClick={() => setNotification(null)}
                className="ml-4 text-lg font-semibold hover:opacity-70"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {vpnTypes.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <p className="text-gray-600 mb-4">No VPN types found.</p>
            <button
              onClick={() => (window.location.href = "/admin/vpn/types/create")}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200"
            >
              Create Your First Type
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
              {vpnTypes.map((type) => (
                <div
                  key={type.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-200"
                >
                  {/* Icon and Name */}
                  <div className="flex items-center mb-3">
                    {type.icon_url ? (
                      <img
                        src={type.icon_url}
                        alt={`${type.name} icon`}
                        className="w-8 h-8 rounded mr-3 object-cover"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-gray-300 rounded mr-3 flex items-center justify-center">
                        <span className="text-gray-600 text-xs font-bold">
                          {type.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <h3 className="font-semibold text-gray-800 truncate">
                      {type.name}
                    </h3>
                  </div>

                  {/* Description */}
                  {type.description && (
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                      {type.description}
                    </p>
                  )}

                  {/* Created Date */}
                  <p className="text-xs text-gray-500 mb-4">
                    Created: {new Date(type.created_at).toLocaleDateString()}
                  </p>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleDelete(type.id, type.name)}
                      disabled={deleteLoading === type.id}
                      className={`flex-1 bg-red-100 text-red-700 px-3 py-2 rounded text-sm font-medium hover:bg-red-200 transition duration-200 ${
                        deleteLoading === type.id
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                    >
                      {deleteLoading === type.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
