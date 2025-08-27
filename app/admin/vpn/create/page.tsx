"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Calendar, Clock, Plus, Trash2 } from "lucide-react";

export default function CreateScheduledVpnPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const [vpnTypes, setVpnTypes] = useState<
    Array<{
      id: string;
      name: string;
      icon_url: string | null;
      description?: string;
    }>
  >([]);

  // Enhanced state with scheduling
  const [configs, setConfigs] = useState<
    Array<{
      file: File | null;
      typeId: string | null;
      description: string;
      scheduledTime: string; // ISO string format (UTC), but derived from local
    }>
  >([]);

  // Scheduling settings
  const [startTime, setStartTime] = useState("");
  const [intervalHours, setIntervalHours] = useState(2);
  const [numberOfConfigs, setNumberOfConfigs] = useState(1);

  const MAX_VPNS = 15;

  useEffect(() => {
    const fetchTypes = async () => {
      try {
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
      }
    };

    fetchTypes();
  }, []);

  // Format Date to "YYYY-MM-DDTHH:mm" (for datetime-local input)
  const formatDateTimeForInput = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  // Parse "YYYY-MM-DDTHH:mm" string as local time
  const parseLocalDateTime = (dateTimeString: string): Date => {
    const [datePart, timePart] = dateTimeString.split("T");
    const [year, month, day] = datePart.split("-").map(Number);
    const [hours, minutes] = timePart.split(":").map(Number);
    return new Date(year, month - 1, day, hours, minutes);
  };

  const generateTimeline = () => {
    if (!startTime || numberOfConfigs <= 0) return;

    const [datePart, timePart] = startTime.split("T");
    const [year, month, day] = datePart.split("-").map(Number);
    const [hours, minutes] = timePart.split(":").map(Number);

    const startDateTime = new Date(year, month - 1, day, hours, minutes);
    console.log("Start time (local):", startDateTime.toLocaleString());

    const timeline = [];

    for (let i = 0; i < numberOfConfigs; i++) {
      const scheduledTime = new Date(startDateTime);
      scheduledTime.setHours(scheduledTime.getHours() + i * intervalHours);

      console.log(
        `Config ${i + 1} scheduled for:`,
        scheduledTime.toLocaleString()
      );

      const formattedTime = formatDateTimeForInput(scheduledTime);

      timeline.push({
        file: null,
        typeId: vpnTypes[0]?.id || null,
        description: vpnTypes[0]?.description || "",
        scheduledTime: formattedTime,
      });
    }

    setConfigs(timeline);
  };

  useEffect(() => {
    if (startTime && intervalHours > 0 && numberOfConfigs > 0) {
      generateTimeline();
    }
  }, [startTime, intervalHours, numberOfConfigs]);

  const handleScheduledTimeChange = (index: number, dateTimeValue: string) => {
    setConfigs((prev) =>
      prev.map((row, i) =>
        i === index
          ? {
              ...row,
              scheduledTime: dateTimeValue, // Already in local "YYYY-MM-DDTHH:mm"
            }
          : row
      )
    );
  };

  const handleInputChange = (
    index: number,
    field: keyof (typeof configs)[0],
    value: any
  ) => {
    setConfigs((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } : row))
    );
  };

  const formatDateTime = (dateTimeString: string) => {
    const date = new Date(dateTimeString);
    return date.toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setNotification(null);

    try {
      const token = Cookies.get("token");

      for (const [index, config] of configs.entries()) {
        const { file, typeId, description, scheduledTime } = config;

        if (!file) {
          throw new Error(
            `Please select a config file for entry #${index + 1}`
          );
        }

        if (!typeId) {
          throw new Error(`Please select a type for entry #${index + 1}`);
        }

        // Convert local datetime string to ISO UTC for API
        const localDate = parseLocalDateTime(scheduledTime);
        const scheduledTimeISO = localDate.toISOString();

        console.log(
          "Sending scheduled time (UTC):",
          scheduledTimeISO,
          "for config",
          index + 1
        );

        const configForm = new FormData();
        configForm.append("typeId", typeId);
        configForm.append("files", file);
        configForm.append("descriptions", description);
        configForm.append("scheduledTime", scheduledTimeISO);

        const configRes = await fetch("/api/vpn/upload-scheduled-configs", {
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
        message: "All scheduled VPNs created successfully!",
        type: "success",
      });
      setTimeout(() => {
        router.push("/admin/vpn");
      }, 1500);
    } catch (error: any) {
      setNotification({ message: error.message, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleTypeChange = (index: number, typeId: string) => {
    const selectedType = vpnTypes.find((type) => type.id === typeId);

    setConfigs((prev) =>
      prev.map((row, i) =>
        i === index
          ? {
              ...row,
              typeId: typeId,
              description: selectedType?.description || "",
            }
          : row
      )
    );
  };

  const addConfigRow = () => {
    if (configs.length >= MAX_VPNS) return;

    const lastConfig = configs[configs.length - 1];
    const lastTime = parseLocalDateTime(lastConfig.scheduledTime);

    const nextTime = new Date(
      lastTime.getTime() + intervalHours * 60 * 60 * 1000
    );

    const firstType = vpnTypes[0];
    setConfigs((prev) => [
      ...prev,
      {
        file: null,
        typeId: firstType?.id || null,
        description: firstType?.description || "",
        scheduledTime: formatDateTimeForInput(nextTime),
      },
    ]);
  };

  const removeConfigRow = (index: number) => {
    setConfigs((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen py-8 px-4 bg-gray-50">
      <div className="w-full flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Create Scheduled VPN Releases
        </h1>
        <Link
          href="/admin/vpn/createType"
          className="bg-blue-600 text-white rounded-md px-4 py-2 text-lg hover:bg-blue-700 transition"
        >
          Create New Type
        </Link>
      </div>

      {notification && (
        <div
          className={`mb-6 p-3 rounded ${
            notification.type === "success" ? "bg-green-500" : "bg-red-500"
          } text-white`}
        >
          {notification.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8 mx-auto max-w-4xl">
        {/* Timeline Generator */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Schedule Timeline
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date & Time
              </label>
              <input
                type="datetime-local"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Interval (Hours)
              </label>
              <input
                type="number"
                min="1"
                max="24"
                value={intervalHours}
                onChange={(e) => setIntervalHours(parseInt(e.target.value))}
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Number of Configs
              </label>
              <input
                type="number"
                min="1"
                max={MAX_VPNS}
                value={numberOfConfigs}
                onChange={(e) => setNumberOfConfigs(parseInt(e.target.value))}
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Config List */}
        {configs.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">
              VPN Configuration Timeline ({configs.length} configs)
            </h2>

            {configs.map((config, index) => (
              <div
                key={index}
                className="border p-6 rounded-lg shadow-sm bg-white relative"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-700">
                      VPN #{index + 1}
                    </h3>
                    <div className="flex items-center text-sm text-blue-600 mt-1">
                      <Clock className="h-4 w-4 mr-1" />
                      Releases: {formatDateTime(config.scheduledTime)}
                    </div>
                  </div>

                  {configs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeConfigRow(index)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Type Selector */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Select Type
                    </label>
                    <select
                      value={config.typeId || ""}
                      onChange={(e) => handleTypeChange(index, e.target.value)}
                      className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {vpnTypes.map((type) => (
                        <option key={type.id} value={type.id}>
                          {type.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Config File Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Config File
                    </label>
                    <input
                      type="file"
                      onChange={(e) =>
                        handleInputChange(
                          index,
                          "file",
                          e.target.files?.[0] || null
                        )
                      }
                      className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600 rounded-md"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={config.description}
                    onChange={(e) =>
                      handleInputChange(index, "description", e.target.value)
                    }
                    placeholder="Description will be auto-populated when you select a type..."
                    rows={2}
                    className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-vertical"
                  />
                </div>

                {/* Scheduled Time (editable) */}
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Scheduled Release Time
                  </label>
                  <input
                    type="datetime-local"
                    value={config.scheduledTime.slice(0, 16)}
                    onChange={(e) =>
                      handleScheduledTimeChange(index, e.target.value)
                    }
                    className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            ))}

            {/* Add More Button */}
            {configs.length < MAX_VPNS && (
              <button
                type="button"
                onClick={addConfigRow}
                className="flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Another VPN
              </button>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || configs.some((c) => !c.file)}
              className={`w-full bg-blue-600 text-white px-4 py-3 rounded-md transition duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                loading || configs.some((c) => !c.file)
                  ? "opacity-70 cursor-not-allowed"
                  : ""
              }`}
            >
              {loading
                ? "Creating Scheduled VPNs..."
                : `Create ${configs.length} Scheduled VPNs`}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
