"use client";

import { useState } from "react";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Simulate API call - replace with actual newsletter service
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStatus("success");
      setEmail("");
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700 p-8 shadow-sm">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
          Stay Updated
        </h3>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Get the latest articles and insights delivered to your inbox.
        </p>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 rounded-lg border border-slate-200 bg-white dark:bg-slate-700 dark:border-slate-600 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:focus:border-sky-400 dark:text-slate-100"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {status === "loading" ? "..." : "Subscribe"}
            </button>
          </div>

          {status === "success" && (
            <p className="mt-3 text-sm text-green-600 dark:text-green-400">
              Thanks for subscribing! Check your email for confirmation.
            </p>
          )}

          {status === "error" && (
            <p className="mt-3 text-sm text-red-600 dark:text-red-400">
              Something went wrong. Please try again.
            </p>
          )}
        </form>

        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
          No spam, unsubscribe at any time.
        </p>
      </div>
    </div>
  );
}