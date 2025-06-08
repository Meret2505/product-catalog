// "use client";
// import React, { useEffect, useState } from "react";

// type Props = {};
// type NewsItem = {
//   id: number;
//   title: string;
//   imageUrl: string;
//   downloadUrl: string;
// };

// const Articles = (props: Props) => {
//   const [news, setNews] = useState<NewsItem[]>([]);

//   useEffect(() => {
//     fetch("http://localhost:3000/news/list")
//       .then((res) => res.json())
//       .then((data) => setNews(data));
//   }, []);

//   const downloadFile = async (url: string, filename: string) => {
//     try {
//       const response = await fetch(url, { mode: "cors" });
//       const blob = await response.blob();
//       const blobUrl = window.URL.createObjectURL(blob);

//       const link = document.createElement("a");
//       link.href = blobUrl;
//       link.download = filename;
//       link.click();

//       window.URL.revokeObjectURL(blobUrl);
//     } catch (err) {
//       alert("Failed to download. The file may block cross-origin access.");
//       console.error(err);
//     }
//   };

//   return (
//     <div>
//       <h2 className="text-2xl font-bold text-purple-700 mb-4 border-b border-purple-300 pb-1">
//         Articles
//       </h2>
//       <div className="space-y-4">
//         {news.map((item) => (
//           <div
//             key={item.id}
//             className="flex items-center gap-4 p-4 bg-white shadow rounded-lg border border-purple-100 hover:shadow-lg transition"
//           >
//             <img
//               src={`http://localhost:3000${item.imageUrl}`}
//               alt={item.title}
//               className="w-20 h-20 object-cover rounded border"
//             />
//             <div className="flex flex-col flex-grow">
//               <p className="text-lg font-medium text-purple-800 mb-2">
//                 {item.title}
//               </p>
//               <a
//                 href={item.downloadUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="self-start bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md transition shadow"
//               >
//                 Download
//               </a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Articles;

// "use client";
// import React, { useEffect, useState } from "react";

// type NewsItem = {
//   id: number;
//   title: string;
//   imageUrl: string;
//   downloadUrl: string;
// };

// const Articles = () => {
//   const [news, setNews] = useState<NewsItem[]>([]);

//   useEffect(() => {
//     fetch("http://localhost:3000/news/list")
//       .then((res) => res.json())
//       .then((data) => setNews(data));
//   }, []);

//   const downloadFile = async (url: string, filename: string) => {
//     try {
//       const response = await fetch(url, { mode: "cors" });
//       const blob = await response.blob();
//       const blobUrl = window.URL.createObjectURL(blob);

//       const link = document.createElement("a");
//       link.href = blobUrl;
//       link.download = filename;
//       link.click();

//       window.URL.revokeObjectURL(blobUrl);
//     } catch (err) {
//       alert("Failed to download. The file may block cross-origin access.");
//       console.error(err);
//     }
//   };

//   return (
//     <section className="container mx-auto px-4 py-10">
//       <h2 className="text-3xl font-bold text-purple-700 mb-6 border-b pb-2 border-purple-300">
//         Latest Articles
//       </h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {news.map((item) => (
//           <div
//             key={item.id}
//             className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
//           >
//             <img
//               src={`http://localhost:3000${item.imageUrl}`}
//               alt={item.title}
//               className="w-full h-40 object-cover"
//             />
//             <div className="p-4">
//               <h3 className="text-lg font-semibold text-gray-800 mb-3">
//                 {item.title}
//               </h3>
//               <button
//                 onClick={() => downloadFile(item.downloadUrl, item.title)}
//                 className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-md transition"
//               >
//                 Download
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Articles;

"use client";
import React, { useEffect, useState } from "react";

type NewsItem = {
  id: number;
  title: string;
  imageUrl: string;
  downloadUrl: string;
};

const Articles = () => {
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    fetch("http://localhost:3000/news/list")
      .then((res) => res.json())
      .then((data) => setNews(data));
  }, []);
  const mockNews: NewsItem[] = [
    {
      id: 1,
      title: "VPN Usage Surges in 2025",
      imageUrl: "/news1.jpeg",
      downloadUrl: "/files/news1.pdf",
    },
    {
      id: 2,
      title: "How to Choose the Right VPN",
      imageUrl: "/news2.jpg",
      downloadUrl: "/files/news2.pdf",
    },
    {
      id: 3,
      title: "Top 5 VPN Apps for Mobile",
      imageUrl: "/news3.jpg",
      downloadUrl: "/files/news3.pdf",
    },
    {
      id: 4,
      title: "Secure Browsing Explained",
      imageUrl: "/news4.jpeg",
      downloadUrl: "/files/news4.pdf",
    },
  ];

  const downloadFile = async (url: string, filename: string) => {
    try {
      const response = await fetch(url, { mode: "cors" });
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename;
      link.click();

      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      alert("Failed to download. The file may block cross-origin access.");
      console.error(err);
    }
  };

  return (
    <section className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-purple-700 mb-6 border-b pb-2 border-purple-300">
        Latest Articles
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockNews.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
          >
            <img
              src={`http://localhost:3000${item.imageUrl}`}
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
      </div>
    </section>
  );
};

export default Articles;
