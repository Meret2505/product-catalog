"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function CreateNewsPage() {
  const [title, setTitle] = useState("");
  const [imageUrl, setImage] = useState<File | null>(null);
  const [downloadUrl, setDownloadUrl] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl) return alert("Image required!");

    const token = Cookies.get("token");
    if (!token) return alert("Unauthorized!");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("image", imageUrl);
    formData.append("downloadUrl", downloadUrl);

    const res = await fetch("https://vpn-backend-5zr0.onrender.com/news", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (res.ok) {
      router.push("/admin/news");
    } else {
      alert(res);
    }
  };

  return (
    <form onSubmit={handleSubmit} className=" mx-auto p-6">
      <h1 className="text-xl font-bold mb-4">Create News</h1>

      <label className="block mb-2">Title</label>
      <input
        className="w-full border p-2 rounded mb-4"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <label className="block mb-2">Image</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files?.[0] || null)}
        className="mb-4"
        required
      />

      <label className="block mb-2">Download URL</label>
      <input
        className="w-full border p-2 rounded mb-4"
        value={downloadUrl}
        onChange={(e) => setDownloadUrl(e.target.value)}
        required
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Create
      </button>
    </form>
  );
}
