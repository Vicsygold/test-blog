import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-extrabold tracking-tight text-slate-900">404</h1>
      <p className="mt-4 max-w-md text-lg text-slate-600">
        The page you were looking for does not exist. It might have been moved or removed.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-sky-500 transition"
      >
        Back to home
      </Link>
    </div>
  );
}
