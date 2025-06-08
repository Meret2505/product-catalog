import LogoutButton from "@/components/LogoutButton";
import "../globals.css";
import Link from "next/link";
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white p-4 hidden md:block">
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
        <nav className="flex flex-col space-y-2 h-full">
          <Link href="/admin/vpn" className="hover:bg-gray-700 p-2 rounded">
            VPN Configs
          </Link>
          <Link href="/admin/news" className="hover:bg-gray-700 p-2 rounded">
            News
          </Link>
          <LogoutButton className="" />
        </nav>
      </aside>

      {/* Mobile topbar and content */}
      <div className="flex-1">
        <header className="md:hidden bg-gray-800 text-white p-4 flex justify-between items-center">
          <span className="font-bold">Admin</span>
          <Link href="/admin/vpn" className="hover:bg-gray-700  rounded">
            VPN Configs
          </Link>
          <Link href="/admin/news" className="hover:bg-gray-700  rounded">
            News
          </Link>
          <LogoutButton />
        </header>
        <main className="p-4">{children}</main>
      </div>
    </div>
  );
}
