"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";

export default function NewNotePage() {
  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:7777";
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [err, setErr] = useState("");

  const handleSave = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await fetch(`${API}/api/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ title, content }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create note");
      router.push("/dashboard");
    } catch (error) {
      setErr(error.message);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-200 min-h-screen flex flex-col">
      <Navbar />
      <main className="flex flex-col items-center justify-center flex-grow px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full max-w-2xl space-y-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Create a New Note
            </h1>
            <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
              Fill in the details below to add a new note.
            </p>
          </div>

          <div className="bg-white dark:bg-background-dark/50 p-6 sm:p-8 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <form onSubmit={handleSave} className="space-y-6">
              {err && (
                <div className="p-3 bg-red-100 text-red-700 rounded">{err}</div>
              )}

              {/* Title */}
              {/* Title */}
              <div>
                <label
                  htmlFor="title"
                  className="block text-base font-semibold text-gray-800 "
                >
                  Title
                </label>
                <div className="mt-1">
                  <input
                    id="title"
                    name="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter a title for your note"
                    className="form-input block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-800 focus:border-primary focus:ring-primary text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-base py-3 px-4"
                    required
                  />
                </div>
              </div>

              {/* Content */}
              <div>
                <label
                  htmlFor="content"
                  className="block text-base font-semibold text-gray-900 "
                >
                  Description
                </label>
                <div className="mt-1">
                  <textarea
                    id="content"
                    name="content"
                    rows={8}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Start writing your note here..."
                    className="form-textarea block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-800 focus:border-primary focus:ring-primary text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-base py-3 px-4"
                    required
                  />
                </div>
              </div>

              {/* Content */}

              {/* Buttons */}
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => router.push("/dashboard")}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-600 text-base font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-600 text-base font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  Add Note
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
