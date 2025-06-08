"use client";
import React from "react";

type Props = {
  className?: string;
};

const LogoutButton = ({ className }: Props) => {
  return (
    <button
      onClick={() => {
        document.cookie = "token=; path=/; max-age=0; SameSite=Lax; Secure";
        window.location.href = "/admin/login";
      }}
      className={`bg-red-600 hover:bg-red-700 md:mt-4 px-2 py-1 rounded text-center ${className}`}
    >
      Logout
    </button>
  );
};

export default LogoutButton;
