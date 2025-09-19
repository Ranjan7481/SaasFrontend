"use client";
import { useState } from "react";
import Navbar from "../../_components/Navbar";
import Sidebar from "../../_components/Sidebar";

export default function InvitePage() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("member");
  const [message, setMessage] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleInvite = async (e) => {
    e.preventDefault();
    setMessage("");

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/invite`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, role }),
    });

    const data = await res.json();
    setMessage(data.message || "Invite sent");
  };

  return (
    <div className="flex">
      <Sidebar user={user} />
      <div className="flex-1">
        <Navbar user={user} />
        <div className="max-w-xl mx-auto p-6">
          <h1 className="text-2xl font-bold mb-4">Invite User</h1>
          {message && <div className="bg-green-100 text-green-700 p-2 rounded">{message}</div>}
          <form onSubmit={handleInvite} className="space-y-4">
            <input
              type="email"
              placeholder="User Email"
              className="w-full border p-2 rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <select
              className="w-full border p-2 rounded"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="member">Member</option>
              <option value="admin">Admin</option>
            </select>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Send Invite
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
