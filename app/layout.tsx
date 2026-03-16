import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { MobileNav } from "@/components/MobileNav";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DevBlog | Skyblue Edition",
  description: "A modern dev blog template built with Next.js and Tailwind CSS.",
  openGraph: {
    title: "DevBlog | Skyblue Edition",
    description: "A modern dev blog template built with Next.js and Tailwind CSS.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevBlog | Skyblue Edition",
    description: "A modern dev blog template built with Next.js and Tailwind CSS.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100 transition-colors`}> 
        <ThemeProvider>
          {/* Navigation */}
          <header className="bg-white/70 backdrop-blur-md border-b border-slate-200 dark:bg-slate-800/70 dark:border-slate-700">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
              <Link href="/" className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">
                Dev<span className="text-sky-600">Blog.</span>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-700 dark:text-slate-300">
                <Link
                  href="/"
                  className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
                >
                  About
                </Link>
                <Link
                  href="/search"
                  className="text-slate-400 hover:text-slate-900 dark:text-slate-500 dark:hover:text-slate-100 transition-colors"
                  title="Search articles"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </Link>
                <ThemeToggle />
              </nav>

              {/* Mobile Navigation */}
              <div className="flex items-center gap-2 md:hidden">
                <ThemeToggle />
                <MobileNav />
              </div>
            </div>
          </header>

          <main className="flex-grow w-full">
            <div className="mx-auto w-full max-w-5xl px-4 py-10">{children}</div>
          </main>

          <footer className="bg-white/80 border-t border-slate-200 dark:bg-slate-800/80 dark:border-slate-700">
            <div className="mx-auto max-w-5xl px-4 py-10 text-center text-sm text-slate-600 dark:text-slate-400">
              <p>© {new Date().getFullYear()} DevBlog. Built with Next.js &amp; Tailwind CSS.</p>
              <p className="mt-2">Designed for clarity, performance, and a modern developer audience.</p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
