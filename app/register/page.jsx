"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tenantSlug, setTenantSlug] = useState("acme");
  const [err, setErr] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:7777"}/api/auth/register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ email, password, tenantSlug }),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");
      router.push("/login");
    } catch (error) {
      setErr(error.message);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display">
      <Navbar />
      <main className="flex items-center justify-center flex-grow px-4 sm:px-6 lg:px-8 py-12">
        <form
          onSubmit={handleRegister}
          className="w-full max-w-md bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 space-y-6"
        >
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white">
            Register
          </h2>
          {err && (
            <div className="p-3 bg-red-100 text-red-700 rounded text-sm">
              {err}
            </div>
          )}

          <div>
            <label className="block text-base font-semibold text-gray-700 dark:text-gray-300">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full border rounded-lg px-4 py-3 text-gray-900 dark:text-white bg-background-light dark:bg-gray-800 border-gray-300 dark:border-gray-600 focus:ring-primary focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="block text-base font-semibold text-gray-700 dark:text-gray-300">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full border rounded-lg px-4 py-3 text-gray-900 dark:text-white bg-background-light dark:bg-gray-800 border-gray-300 dark:border-gray-600 focus:ring-primary focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="block text-base font-semibold text-gray-700 dark:text-gray-300">
              Tenant
            </label>
            <select
              value={tenantSlug}
              onChange={(e) => setTenantSlug(e.target.value)}
              className="mt-1 w-full border rounded-lg px-4 py-3 text-gray-900 dark:text-white bg-background-light dark:bg-gray-800 border-gray-300 dark:border-gray-600 focus:ring-primary focus:border-primary"
            >
              <option value="acme">Acme</option>
              <option value="globex">Globex</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg py-3 transition"
          >
            Register
          </button>
        </form>
      </main>
    </div>
  );
}
