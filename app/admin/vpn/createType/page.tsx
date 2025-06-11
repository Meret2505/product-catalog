"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
export default function CreateVpnTypePage() {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setNotification({ message: "Type name is required", type: "error" });
      return;
    }

    setLoading(true);
    setNotification(null);

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      if (icon) formData.append("icon", icon);

      const token = Cookies.get("token");

      const res = await fetch(
        "https://vpn-backend-5zr0.onrender.com/vpn/type",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create VPN type");
      }

      setNotification({
        message: "VPN Type created successfully!",
        type: "success",
      });

      // Reset form
      setName("");
      setIcon(null);

      // Redirect back to create-vpn page or show success
      setTimeout(() => {
        router.push("/admin/vpn/create"); // Adjust this path to your actual create-vpn route
      }, 1500);
    } catch (err: any) {
      setNotification({
        message: err.message || "An unexpected error occurred",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className=" mx-auto bg-white rounded-lg p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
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

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Input */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Type Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="E.g. WireGuard, OpenVPN"
              className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Icon Upload */}
          <div>
            <label
              htmlFor="icon"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Icon Image (PNG, JPG)
            </label>
            <input
              id="icon"
              type="file"
              accept="image/*"
              onChange={(e) => setIcon(e.target.files?.[0] || null)}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600 rounded-md"
            />

            {/* Icon Preview */}
            {icon && (
              <div className="mt-2">
                <img
                  src={URL.createObjectURL(icon)}
                  alt="Preview"
                  className="w-16 h-16 object-cover rounded-md border"
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 text-white px-4 py-3 rounded-md transition duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Creating..." : "Create Type"}
          </button>
        </form>
      </div>
    </div>
  );
}
