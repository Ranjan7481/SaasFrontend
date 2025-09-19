"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function DashboardPage() {
  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:7777";
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Admin invite form state
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("member");

  const fetchMe = async () => {
    try {
      const res = await fetch(`${API}/api/auth/me`, { credentials: "include" });
      if (!res.ok) return;
      const data = await res.json();
      setUser(data);
    } catch (e) {}
  };

  const fetchNotes = async () => {
    if (user?.role !== "member") return;
    try {
      const res = await fetch(`${API}/api/notes`, { credentials: "include" });
      if (!res.ok) {
        setNotes([]);
        return;
      }
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      setNotes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMe();
  }, []);

  useEffect(() => {
    if (user) fetchNotes();
  }, [user]);

  // Auto-hide message after 2 sec
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleDelete = async (id) => {
    try {
      await fetch(`${API}/api/notes/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      setNotes((s) => s.filter((n) => n._id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const handleUpgrade = async () => {
    if (!user) return setMessage("Please login as tenant admin to upgrade.");
    try {
      const res = await fetch(`${API}/api/tenants/${user.tenantSlug}/upgrade`, {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      setMessage(data.message || "Upgraded");
      await fetchMe();
    } catch (err) {
      setMessage("Upgrade failed");
    }
  };

  const handleInvite = async (e) => {
    e.preventDefault();
    if (!inviteEmail) return setMessage("Enter email to invite");

    try {
      const res = await fetch(`${API}/api/tenants/invite-user`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: inviteEmail, role: inviteRole }),
      });
      const data = await res.json();
      setMessage(data.message || "User invited");
      setInviteEmail("");
      setInviteRole("member");
    } catch (err) {
      setMessage("Invite failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Notes</h1>
          <div className="flex gap-3">
            {user?.role === "member" && (
              <a
                href="/notes/new"
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                Add Note
              </a>
            )}
            {user?.role === "admin" && user?.plan !== "pro" && (
              <button
                onClick={handleUpgrade}
                className="px-4 py-2 bg-purple-600 text-white rounded"
              >
                Upgrade to Pro
              </button>
            )}
          </div>
        </div>

        {message && (
          <div className="mb-4 p-3 bg-purple-50 text-purple-700 rounded text-center">
            {message}
          </div>
        )}

        {/* Notes Table */}
        {user?.role === "member" &&
          (loading ? (
            <div>Loading notes...</div>
          ) : notes.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              No notes yet. Create your first note.
            </div>
          ) : (
            <div className="overflow-x-auto bg-background-light dark:bg-background-dark rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left">
                <thead className="bg-slate-100 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
                      Title
                    </th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
                      Description
                    </th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-600 dark:text-slate-300 text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {notes.map((note) => (
                    <tr
                      key={note._id}
                      className="hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-slate-100">
                        {note.title}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                        {note.content}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-4">
                          <a
                            href={`/notes/${note._id}/edit`}
                            className="flex items-center gap-1 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors"
                          >
                            Edit
                          </a>
                          <button
                            onClick={() => handleDelete(note._id)}
                            className="flex items-center gap-1 text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-500 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}

        {/* Admin Panel */}
        {user?.role === "admin" && (
          <div className="mt-10 flex justify-center">
            <div className="w-full max-w-md p-6 bg-gray-50 dark:bg-gray-900 border rounded-lg shadow">
              <p className="text-gray-700 dark:text-gray-300 mb-4 text-center">
                Admins can invite users and upgrade plan.
              </p>
              <form onSubmit={handleInvite} className="flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="User email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="px-3 py-2 border rounded bg-white dark:bg-gray-800 text-slate-900 dark:text-slate-100"
                  required
                />
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="px-3 py-2 border rounded bg-white dark:bg-gray-800 text-slate-900 dark:text-slate-100"
                >
                  <option value="member">Member</option>
                  <option value="admin">Admin</option>
                </select>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
                >
                  Invite User
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
