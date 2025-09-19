"use client";
import Link from "next/link";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-white to-indigo-100">
      <Navbar />
      <main className="flex-grow flex flex-col items-center justify-center py-16 px-4">
        <div className="max-w-2xl w-full text-center p-10 bg-white rounded-2xl shadow-lg border">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Welcome to Notes SaaS
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-gray-600 mb-8">
            A{" "}
            <span className="font-semibold text-indigo-600">
              multi-tenant notes app
            </span>{" "}
            — Free plan lets you create{" "}
            <span className="font-medium">3 notes</span>, while Pro gives{" "}
            <span className="font-medium">unlimited access</span>.
          </p>

          {/* Test accounts */}
          <div className="bg-gray-50 p-6 rounded-xl shadow-inner mb-8 text-left">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              🚀 Test Accounts
            </h2>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>
                <span className="font-medium">Admin (Acme):</span>{" "}
                admin@acme.test / password
              </li>
              <li>
                <span className="font-medium">User (Acme):</span> user@acme.test
                / password
              </li>
              <li>
                <span className="font-medium">Admin (Globex):</span>{" "}
                admin@globex.test / password
              </li>
              <li>
                <span className="font-medium">User (Globex):</span>{" "}
                user@globex.test / password
              </li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-6">
            <Link
              href="/login"
              className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition"
            >
              Register
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
