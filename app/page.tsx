import Link from "next/link";
import { blogPosts } from "../lib/data";

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="border-b-4 border-sky-500 pb-4 mb-8">
        <h1 className="text-4xl font-bold text-black">Latest Articles</h1>
        <p className="text-gray-600 mt-2">Thoughts, tutorials, and insights.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {blogPosts.map((post) => (
          <div 
            key={post.id} 
            className="border-2 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(135,206,235,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all flex flex-col"
          >
            <p className="text-sm font-bold text-sky-500 mb-2">{post.date}</p>
            <h2 className="text-2xl font-bold text-black mb-3">{post.title}</h2>
            <p className="text-black mb-6 flex-grow">{post.excerpt}</p>
            
            <Link 
              href={`/post/${post.id}`}
              className="bg-black text-white text-center font-bold py-2 px-4 hover:bg-sky-500 transition-colors"
            >
              Read Article →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}