"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="font-bold text-xl">VPN Portal</div>

        {/* Desktop links */}
        <div className="hidden md:flex space-x-6">
          <Link href="/">Home</Link>
          <Link href="#vpn-list-section">VPN</Link>
          <Link href="#article">Articles</Link>
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </div>

        {/* Hamburger button (mobile) */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden mt-2 space-y-2  flex flex-col gap-1 items-start">
          <Link
            href="/"
            className="hover:bg-blue-700 block w-full p-1 rounded-md px-2"
          >
            Home
          </Link>
          <Link
            href="#vpn-list-section"
            className="hover:bg-blue-700 block w-full p-1 rounded-md px-2"
          >
            VPN
          </Link>
          <Link
            href="#article"
            className="hover:bg-blue-700 block w-full p-1 rounded-md px-2"
          >
            Articles
          </Link>
          <Link
            href="/about"
            className="hover:bg-blue-700 block w-full p-1 rounded-md px-2"
          >
            About
          </Link>
          <Link
            href="/privacy"
            className="hover:bg-blue-700 block w-full p-1 rounded-md px-2"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="hover:bg-blue-700 block w-full p-1 rounded-md px-2"
          >
            Terms
          </Link>
          <Link
            href="/contact"
            className="hover:bg-blue-700 block w-full p-1 rounded-md px-2"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
