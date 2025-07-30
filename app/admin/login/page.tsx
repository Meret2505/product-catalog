// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function LoginPage() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const router = useRouter();

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();

//     const res = await fetch(
//       "https://vpn-backend-5zr0.onrender.com/admin/login",
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ username, password }),
//       }
//     );

//     if (res.ok) {
//       const data = await res.json();

//       document.cookie = `token=${data.access_token}; path=/; max-age=86400; SameSite=Strict`;

//       router.push("/admin");
//     } else {
//       alert("Login failed!");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4">
//       <form
//         onSubmit={handleLogin}
//         className="w-full max-w-sm p-6 border rounded shadow"
//       >
//         <h2 className="text-2xl font-bold mb-4 text-center">Admin Login</h2>

//         <label className="block mb-1 font-medium">Username</label>
//         <input
//           type="text"
//           required
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           className="w-full border px-3 py-2 mb-4 rounded"
//         />

//         <label className="block mb-1 font-medium">Password</label>
//         <input
//           type="password"
//           required
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="w-full border px-3 py-2 mb-6 rounded"
//         />

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

interface AuthFormProps {
  mode: "login" | "register";
}

function setCookie(name: string, value: string, days: number = 1) {
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
}

export default function AuthForm({ mode }: AuthFormProps) {
  const pathname = usePathname();
  mode = pathname.includes("/register") ? "register" : "login";
  console.log(mode);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        if (mode === "login") {
          // Store token in localStorage
          setCookie("token", data.access_token, 1);
          router.push("/admin");
        } else {
          // Registration successful, redirect to login
          alert("Registration successful! Please login.");
          router.push("/admin/login");
        }
      } else {
        setError(data.error || "Authentication failed");
      }
    } catch (error) {
      console.error("Auth error:", error);
      setError("Network error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">
          {mode === "login" ? "Admin Login" : "Admin Registration"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              minLength={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              minLength={6}
            />
          </div>

          {error && <div className="text-red-500 text-sm">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 disabled:opacity-50"
          >
            {loading
              ? "Processing..."
              : mode === "login"
              ? "Login"
              : "Register"}
          </button>
        </form>

        <div className="mt-4 text-center">
          {mode === "login" ? (
            <p>
              Need an account?{" "}
              <a
                href="/auth/register"
                className="text-blue-500 hover:underline"
              >
                Register here
              </a>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <a href="/admin/login" className="text-blue-500 hover:underline">
                Login here
              </a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
