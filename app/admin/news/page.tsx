"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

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
          </div>
        ))}
      </div>
    </div>
  );
}
