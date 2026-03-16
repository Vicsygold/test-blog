import Link from "next/link";
import { blogPosts, getAllTags } from "../lib/data";

export default function Home() {
  const featured = blogPosts[0];
  const allTags = getAllTags();

  return (
    <div className="space-y-16">
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-slate-50 p-10 shadow-sm">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-500">
            Developer Journal
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Guides, experiments, and ideas for modern web development.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-700">
            A clean, minimalist blog template built with Next.js and Tailwind CSS. Browse the latest posts or learn more about the creator.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={`/post/${featured.id}`}
              className="inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-sky-500 transition"
            >
              Explore latest article
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition"
            >
              About this site
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Latest Articles</h2>
            <p className="mt-1 text-sm text-slate-600">Fresh ideas, tutorials, and tips straight from the blog.</p>
          </div>
          <Link href="/about" className="text-sm font-semibold text-sky-600 hover:text-sky-500">
            Learn more about the author →
          </Link>
        </div>

        {/* Tags Filter */}
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="text-sm font-medium text-slate-700">Filter by topic:</span>
          {allTags.map((tag) => (
            <Link
              key={tag}
              href={`/tag/${encodeURIComponent(tag)}`}
              className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-sky-100 hover:text-sky-700 transition-colors"
            >
              {tag}
            </Link>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {blogPosts.map((post) => (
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
      </section>
    </div>
  );
}
