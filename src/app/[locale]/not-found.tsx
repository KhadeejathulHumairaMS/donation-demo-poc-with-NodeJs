import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <h2 className="text-2xl sm:text-3xl font-semibold text-primary mb-2">
        Page Not Found
      </h2>
      <p className="text-gray-500 mb-6 text-sm sm:text-base">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-6 bg-primary py-2 text-white rounded transition text-sm sm:text-base border-2 border-transparent hover:border-primary hover:bg-hover hover:text-primary"
        style={{ boxSizing: "border-box", display: "inline-block" }}
      >
        Go Home
      </Link>
    </div>
  );
}
