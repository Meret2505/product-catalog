"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
type NewsItem = {
  id: number;
  title: string;
  imageUrl: string;
  downloadUrl: string;
};

export default function AdminNewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    fetch("https://vpn-backend-5zr0.onrender.com/news/list")
      .then((res) => res.json())
      .then((data) => setNews(data));
  }, []);
  const handleDelete = async (id: number) => {
    const confirmDelete = confirm("Are you sure you want to delete this news?");
    if (!confirmDelete) return;
    const token = Cookies.get("token");
    try {
      const res = await fetch(
        `https://vpn-backend-5zr0.onrender.com/news/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error("Failed to delete news");

      // Remove deleted item from state
      setNews((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      alert("Error deleting news");
      console.error(err);
    }
  };

  return (
    <div>
      <div className="flex w-full justify-between items-center mb-6">
        <h1 className="text-2xl font-bold mb-4">All News</h1>
        <Link
          href={"/admin/news/create"}
          className="mb-6 inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Create New News
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {news.map((item) => (
          <div
            key={item.id}
            className="border p-4 rounded shadow flex items-center gap-4"
          >
            <img
              src={`https://vpn-backend-5zr0.onrender.com${item.imageUrl}`}
              alt={item.title}
              className="w-16 h-16 object-cover rounded"
            />
            <div className="flex-1">
              <h2 className="font-semibold">{item.title}</h2>
              <a
                href={`https://vpn-backend-5zr0.onrender.com/news/download/${item.downloadUrl}`}
                className="text-sm text-blue-600 underline"
                download
                title={`Download ${item.title} Config`}
              >
                Download
              </a>
            </div>
            <button
              onClick={() => handleDelete(item.id)}
              className=" text-red-500 hover:text-red-700 text-2xl font-bold"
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
