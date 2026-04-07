import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <p className="text-6xl font-extrabold text-[#0A7A4B] mb-4">404</p>
      <h1 className="text-2xl font-extrabold text-gray-900 mb-3">
        Page not found
      </h1>
      <p className="text-sm text-gray-500 mb-8 max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        className="bg-[#0A7A4B] text-white text-[13px] font-extrabold px-6 py-3 rounded-xl hover:bg-[#065C37] transition-colors"
      >
        Back to Home →
      </Link>
    </div>
  );
}