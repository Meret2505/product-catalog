import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VPN & News Hub – Download VPN Configs & Read Latest VPN News",
  description:
    "Access top VPN configurations for OpenVPN, WireGuard, and more. Stay updated with the latest VPN news, guides, and secure browsing tips at VPN & News Hub.",
  keywords: [
    "VPN",
    "VPN Configurations",
    "OpenVPN",
    "WireGuard",
    "VPN News",
    "Secure Browsing",
    "VPN Downloads",
  ],
  authors: [{ name: "VPN & News Hub Team" }],
  viewport: "width=device-width, initial-scale=1",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "VPN & News Hub – Download VPN Configs & Read Latest VPN News",
    description:
      "Access top VPN configurations for OpenVPN, WireGuard, and more. Stay updated with the latest VPN news, guides, and secure browsing tips at VPN & News Hub.",
    url: "https://vpn-portal-alpha.vercel.app/",
    siteName: "VPN & News Hub",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8029502788802846"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 text-gray-800`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
