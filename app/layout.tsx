import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DevBlog | Skyblue Edition",
  description: "A blog built with Next.js and Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        {/* Skyblue Navbar */}
        <header className="bg-sky-500 text-white shadow-md">
          <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-black tracking-tighter">
              Dev<span className="text-black">Blog.</span>
            </Link>
            <nav>
              <Link href="/" className="font-semibold hover:text-black transition-colors">
                Home
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-grow max-w-4xl mx-auto p-6 w-full">
          {children}
        </main>

        {/* Black Footer */}
        <footer className="bg-black text-white py-6 mt-10">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <p>© {new Date().getFullYear()} DevBlog. Built with Next.js.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}