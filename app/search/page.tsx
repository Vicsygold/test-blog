"use client";

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { searchPosts } from "@/lib/data";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchQuery, setSearchQuery] = useState(query);
  const [results, setResults] = useState(searchPosts(query));

  useEffect(() => {
    setResults(searchPosts(searchQuery));
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const q = formData.get("q") as string;
    setSearchQuery(q);
    // Update URL without page reload
    window.history.replaceState({}, "", `/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-500 transition-colors mb-4"
          >
            ← Back to home
          </Link>
          <h1 className="text-3xl font-bold text-slate-900">Search Articles</h1>
          <p className="mt-1 text-sm text-slate-600">
            Search through all articles by title, content, or tags.
          </p>
        </div>
      </div>

      <form onSubmit={handleSearch} className="max-w-md">
        <div className="relative">
          <input
            type="text"
            name="q"
            placeholder="Search articles..."
            defaultValue={query}
            className="w-full rounded-full border border-slate-200 bg-white px-4 py-3 pr-12 text-sm shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-sky-600 p-2 text-white hover:bg-sky-500 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </form>

      {searchQuery && (
        <div className="space-y-6">
          <p className="text-sm text-slate-600">
            {results.length} result{results.length !== 1 ? 's' : ''} for &ldquo;{searchQuery}&rdquo;
          </p>

          {results.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {results.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full bg-sky-100 px-2 py-1 text-xs font-medium text-sky-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                      <span>{post.date}</span>
                      <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-700">{post.readingTime}</span>
                    </div>

                    <h3 className="text-xl font-semibold text-slate-900 transition group-hover:text-sky-600">
                      {post.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                  </div>

                  <Link
                    href={`/post/${post.id}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-500"
                  >
                    Read article →
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-600">No articles found matching your search.</p>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-sky-500 transition mt-4"
              >
                Browse all articles
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="text-center py-12">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
