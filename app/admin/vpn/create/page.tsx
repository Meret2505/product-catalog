"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CreateVpnPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // Updated VPN types to include description
  const [vpnTypes, setVpnTypes] = useState<
    Array<{
      id: string;
      name: string;
      icon_url: string | null;
      description?: string; // Add description field
    }>
  >([]);

  // Form state - updated to include description
  const [configs, setConfigs] = useState<
    Array<{
      file: File | null;
      typeId: string | null;
      description: string; // Added description field
    }>
  >([
    {
      file: null,
      typeId: null,
      description: "", // Initialize with empty string
    },
  ]);

  const MAX_VPNS = 15;

  // Fetch existing types on mount
  useEffect(() => {
    const fetchTypes = async () => {
      try {
        // Step 1: Get token using js-cookie
        const accessToken = Cookies.get("token");

        if (!accessToken) {
          throw new Error("Access token not found in cookies");
        }

        // Step 2: Fetch types with Bearer token
        const res = await fetch("/api/vpn/types", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (!res.ok) throw new Error("Failed to fetch types");

        const data = await res.json();
        setVpnTypes(data);

        if (data.length > 0) {
          setConfigs((prev) =>
            prev.map((c) => ({
              ...c,
              typeId: data[0].id,
              description: data[0].description || "", // Set initial description from first type
            }))
          );
        }
      } catch (err: any) {
        setNotification({
          message: err.message || "Failed to load types",
          type: "error",
        });
      }
    };

    fetchTypes();
  }, []);

  // Add more config rows
  const addConfigRow = () => {
    if (configs.length >= MAX_VPNS) return;

    const firstType = vpnTypes[0];
    setConfigs((prev) => [
      ...prev,
      {
        file: null,
        typeId: firstType?.id || null,
        description: firstType?.description || "", // Auto-populate with first type's description
      },
    ]);
  };

  // Remove config row
  const removeConfigRow = (index: number) => {
    setConfigs((prev) => prev.filter((_, i) => i !== index));
  };

  // Handle input changes
  const handleInputChange = (
    index: number,
    field: keyof (typeof configs)[0],
    value: any
  ) => {
    setConfigs((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } : row))
    );
  };

  // Handle type selection change - AUTO-POPULATE DESCRIPTION
  const handleTypeChange = (index: number, typeId: string) => {
    const selectedType = vpnTypes.find((type) => type.id === typeId);

    setConfigs((prev) =>
      prev.map((row, i) =>
        i === index
          ? {
              ...row,
              typeId: typeId,
              description: selectedType?.description || "", // Auto-populate description
            }
          : row
      )
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setNotification(null);

    try {
      const token = Cookies.get("token");

      for (const [index, config] of configs.entries()) {
        const { file, typeId, description } = config;

        if (!file) {
          throw new Error(
            `Please select a config file for entry #${index + 1}`
          );
        }

        if (!typeId) {
          throw new Error(`Please select a type for entry #${index + 1}`);
        }

        // Upload config file with description
        const configForm = new FormData();
        configForm.append("typeId", typeId);
        configForm.append("files", file);
        configForm.append("descriptions", description); // Add description to form data

        const configRes = await fetch("/api/vpn/upload-configs", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: configForm,
        });

        const configData = await configRes.json();

        if (!configRes.ok)
          throw new Error(
            configData.message || `Failed to upload config #${index + 1}`
          );
      }

      setNotification({
        message: "All VPNS created successfully!",
        type: "success",
      });
      setTimeout(() => {
        router.push("/admin/vpn"); // Adjust this path to your actual create-vpn route
      }, 1500);
    } catch (error: any) {
      setNotification({ message: error.message, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  console.log(vpnTypes);

  return (
    <div className="min-h-screen py-8 px-4 bg-gray-50">
      <div className="w-full flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Create Multiple VPNS
        </h1>
        {/* Link or button to go to CreateNewTypeModal or separate page */}
        <Link
          href="/admin/vpn/createType"
          className="bg-blue-600 text-white rounded-md px-4 py-2 text-lg hover:bg-blue-700 transition"
        >
          Create New Type
        </Link>
      </div>

      {/* Notification */}
      {notification && (
        <div
          className={`mb-6 p-3 rounded ${
            notification.type === "success" ? "bg-green-500" : "bg-red-500"
          } text-white`}
        >
          {notification.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8 mx-auto">
        {/* List of Config Rows */}
        {configs.map((config, index) => (
          <div key={index} className="border p-4 rounded-md space-y-4 relative">
            <h3 className="font-semibold text-gray-700">VPN #{index + 1}</h3>

            {/* Type Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Type
              </label>
              <select
                value={config.typeId || ""}
                onChange={(e) => handleTypeChange(index, e.target.value)} // Use new handler
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {vpnTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Description Field - NOW AUTO-POPULATED */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
                <span className="text-xs text-blue-600 ml-1">
                  (Auto-populated from type, editable)
                </span>
              </label>
              <textarea
                value={config.description}
                onChange={(e) =>
                  handleInputChange(index, "description", e.target.value)
                }
                placeholder="Description will be auto-populated when you select a type..."
                rows={3}
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-vertical"
              />
              {/* Show which type's description is being used */}
              {config.typeId && (
                <p className="text-xs text-gray-500 mt-1">
                  Using description from:{" "}
                  {vpnTypes.find((t) => t.id === config.typeId)?.name}
                </p>
              )}
            </div>

            {/* Config File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Config File
              </label>
              <input
                type="file"
                onChange={(e) =>
                  handleInputChange(index, "file", e.target.files?.[0] || null)
                }
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600 rounded-md"
              />
            </div>

            {/* Remove Button */}
            {configs.length > 1 && (
              <button
                type="button"
                onClick={() => removeConfigRow(index)}
                className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-xl"
              >
                &times;
              </button>
            )}
          </div>
        ))}

        {/* Add More Button */}
        {configs.length < MAX_VPNS && (
          <button
            type="button"
            onClick={addConfigRow}
            className="mt-2 px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
          >
            + Add Another VPN
          </button>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-blue-600 text-white px-4 py-3 rounded-md transition duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            loading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Creating..." : `Create Up to ${configs.length} VPNS`}
        </button>
      </form>
    </div>
  );
}
