"use client";
import { useState } from "react";
import Navbar from "../../_components/Navbar";
import Sidebar from "../../_components/Sidebar";

export default function UpgradePage() {
  const [message, setMessage] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleUpgrade = async () => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/tenants/${user.tenantSlug}/upgrade`,
      { method: "POST", credentials: "include" }
    );
    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div className="flex">
      <Sidebar user={user} />
      <div className="flex-1">
        <Navbar user={user} />
        <div className="max-w-xl mx-auto p-6">
          <h1 className="text-2xl font-bold mb-4">Upgrade Plan</h1>
          {message && <div className="bg-green-100 text-green-700 p-2 rounded">{message}</div>}
          <button
            onClick={handleUpgrade}
            className="px-6 py-3 bg-purple-600 text-white rounded hover:bg-purple-700"
          >
            Upgrade to Pro
          </button>
        </div>
      </div>
    </div>
  );
}
