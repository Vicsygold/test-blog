import { blogPosts } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

// This tells Next.js to pre-render these specific URLs at build time
export function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id,
  }));
}

export default async function BlogPost({ params }: { params: { id: string } }) {
  // Await params to ensure compatibility with Next.js 15+ routing mechanics
  const resolvedParams = await params; 
  
  const post = blogPosts.find((p) => p.id === resolvedParams.id);

  if (!post) {
    notFound(); // Triggers the default Next.js 404 page if post doesn't exist
  }

  return (
    <article className="max-w-2xl mx-auto mt-10">
      <Link 
        href="/" 
        className="text-sky-500 font-bold hover:text-black mb-8 inline-block transition-colors"
      >
        ← Back to Home
      </Link>

      <div className="border-l-8 border-sky-500 pl-6 mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-black leading-tight">
          {post.title}
        </h1>
        <p className="text-sm font-bold text-gray-500 mt-4">
          Published on {post.date}
        </p>
      </div>

      <div className="prose prose-lg text-black leading-relaxed">
        <p>{post.content}</p>
      </div>
    </article>
  );
}