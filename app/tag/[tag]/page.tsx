import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostsByTag, getAllTags } from "@/lib/data";

export function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((tag) => ({
    tag: encodeURIComponent(tag),
  }));
}

export function generateMetadata({ params }: { params: { tag: string } }) {
  const decodedTag = decodeURIComponent(params.tag);
  return {
    title: `${decodedTag} Articles | DevBlog`,
    description: `Articles tagged with ${decodedTag}`,
  };
}

export default function TagPage({ params }: { params: { tag: string } }) {
  const decodedTag = decodeURIComponent(params.tag);
  const posts = getPostsByTag(decodedTag);

  if (posts.length === 0) {
    notFound();
  }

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
          <h1 className="text-3xl font-bold text-slate-900">
            Articles tagged with &ldquo;{decodedTag}&rdquo;
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {posts.length} article{posts.length !== 1 ? 's' : ''} found
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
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
    </div>
  );
}
