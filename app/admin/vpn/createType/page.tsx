// Example Create Type Form Component (you'll need to add this to your existing create type page)

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function CreateVpnTypePage() {
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setNotification(null);

    const formData = new FormData(e.target as HTMLFormElement);
    const token = Cookies.get("token");

    try {
      const res = await fetch("/api/vpn/types", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create VPN type");
      }

      setNotification({
        message: "VPN type created successfully!",
        type: "success",
      });

      setTimeout(() => {
        router.push("/admin/vpn/create");
      }, 1500);
    } catch (error: any) {
      setNotification({
        message: error.message,
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 bg-gray-50">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Create New VPN Type
        </h1>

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

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-sm space-y-4"
        >
          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Type Name *
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="e.g., OpenVPN, WireGuard, etc."
              className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description Field - NEW */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Default Description
            </label>
            <textarea
              name="description"
              rows={4}
              placeholder="Enter a default description that will be auto-populated for new configs of this type..."
              className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-vertical"
            />
            <p className="text-xs text-gray-500 mt-1">
              This description will be automatically used for new VPN configs of
              this type (users can still edit it)
            </p>
          </div>

          {/* Icon Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Icon (Optional)
            </label>
            <input
              type="file"
              name="icon"
              accept="image/*"
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600 rounded-md"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 text-white px-4 py-3 rounded-md transition duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Creating..." : "Create VPN Type"}
          </button>
        </form>
      </div>
    </div>
  );
}
