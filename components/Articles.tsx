"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";

type NewsItem = {
  id: number;
  title: string;
  imageUrl: string;
  downloadUrl: string;
};

const Articles = () => {
  // --- DYNAMIC BACKEND FETCH (commented for AdSense approval) ---
  /*
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch("https://vpn-backend-5zr0.onrender.com/news/list")
      .then((res) => res.json())
      .then((data) => {
        setNews(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching news:", error);
        setIsLoading(false);
      });
  }, []);
  */
  // --- END DYNAMIC BACKEND FETCH ---

  // Static articles for AdSense approval
  const staticArticles = [
    {
      id: 1,
      title: "What is a VPN and Why Do You Need One?",
      imageUrl: "/articles/vpn-basics.jpg",
      content:
        "A VPN (Virtual Private Network) is a service that encrypts your internet connection and hides your IP address, making your online actions virtually untraceable. VPNs are essential for protecting your privacy, securing your data on public Wi-Fi, and accessing content restricted by region.",
      url: "/articles/what-is-a-vpn",
    },
    {
      id: 2,
      title: "How to Choose the Best VPN Provider in 2024",
      imageUrl: "/articles/choose-vpn.jpg",
      content:
        "Choosing a VPN can be overwhelming. Look for providers with strong encryption, a no-logs policy, fast speeds, and good customer support. Compare features, pricing, and user reviews to find the best fit for your needs.",
      url: "/articles/choose-vpn",
    },
    {
      id: 3,
      title: "Top 5 VPNs for Streaming and Privacy",
      imageUrl: "/articles/top5-vpns.jpg",
      content:
        "Streaming services often block VPNs, but some providers excel at bypassing these restrictions. Our top picks for streaming and privacy in 2024 are ExpressVPN, NordVPN, Surfshark, CyberGhost, and Private Internet Access.",
      url: "/articles/top5-vpns",
    },
    {
      id: 4,
      title: "VPN vs Proxy: What’s the Difference and Which Should You Use?",
      imageUrl: "/vpn-icons/expressvpn.jpg",
      content:
        "VPNs and proxies both help you access restricted content, but they work differently. Learn the key differences, pros and cons, and which tool is best for privacy, security, and streaming.",
      url: "/articles/vpn-vs-proxy",
    },
    {
      id: 5,
      title: "How to Use a VPN for Streaming: Step-by-Step Guide",
      imageUrl: "/vpn-icons/surfshark.jpg",
      content:
        "Unlock your favorite shows and movies from anywhere in the world. This guide walks you through using a VPN for streaming, choosing the right provider, and troubleshooting common issues.",
      url: "/articles/vpn-for-streaming",
    },
  ];

  // --- DYNAMIC NEWS RENDERING (commented for AdSense approval) ---
  /*
  if (isLoading && news.length === 0) {
    return (
      <section className="container mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold text-purple-700 mb-6 border-b pb-2 border-purple-300">
          Latest Articles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, index) => (
            <div
              key={`skeleton-${index}`}
              className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse"
            >
              <div className="w-full h-40 bg-gray-200"></div>
              <div className="p-4">
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-8 bg-gray-200 rounded w-24"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  */
  // --- END DYNAMIC NEWS RENDERING ---

  return (
    <section className="container mx-auto px-4 py-10" id="article">
      <h2 className="text-3xl font-bold text-purple-700 mb-6 border-b pb-2 border-purple-300">
        Latest Articles
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Static articles for AdSense */}
        {staticArticles.map((item) => (
          <div
            key={`static-article-${item.id}`}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
          >
            <Image
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-40 object-cover"
              width={200}
              height={200}
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm mb-2">{item.content}</p>
              <a
                href={item.url}
                className="self-start bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md transition shadow mt-2 inline-block"
              >
                Read More
              </a>
            </div>
          </div>
        ))}
        {/* Dynamic news from API (commented for AdSense approval) */}
        {/*
        {news.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
          >
            <img
              src={`${item.imageUrl}`}
              alt={item.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                {item.title}
              </h3>
              <a
                href={item.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md transition shadow"
              >
                Download
              </a>
            </div>
          </div>
        ))}
        */}
      </div>
    </section>
  );
};

export default Articles;
