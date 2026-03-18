import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
        Page not found
      </h1>
      <p className="text-neutral-600 dark:text-neutral-400 mb-6">
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-lg bg-amber-700 px-6 py-3 font-medium text-white hover:bg-amber-800 transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}
