import Link from "next/link";

export default function ArticleNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950">
        Article not found
      </h1>
      <p className="mt-3 text-sm text-neutral-600">
        The story you’re looking for may have moved or no longer exists.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-md bg-neutral-950 px-5 text-sm font-medium text-white hover:bg-neutral-800"
        >
          Back to Home
        </Link>
        <Link
          href="/search"
          className="inline-flex h-10 items-center rounded-md border border-neutral-300 px-5 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
        >
          Search articles
        </Link>
      </div>
    </div>
  );
}
