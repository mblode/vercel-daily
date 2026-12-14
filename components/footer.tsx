import { cacheLife } from "next/cache";
import Link from "next/link";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getUTCFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-neutral-600 sm:flex-row sm:items-center sm:px-6">
        <p>
          &copy; <CopyrightYear /> Vercel Daily. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          <Link href="/" className="transition-colors hover:text-neutral-950">
            Home
          </Link>
          <Link href="/search" className="transition-colors hover:text-neutral-950">
            Search
          </Link>
        </div>
      </div>
    </footer>
  );
}
