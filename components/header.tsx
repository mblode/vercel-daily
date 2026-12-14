import Link from "next/link";
import { Suspense } from "react";
import { Newspaper, Search } from "lucide-react";
import { getSubscriptionState } from "@/lib/subscription";
import { HeaderSubscriptionControls } from "./subscription-controls";

async function SubscriptionIndicator() {
  const { subscribed } = await getSubscriptionState();
  return <HeaderSubscriptionControls subscribed={subscribed} />;
}

function SubscriptionSkeleton() {
  return (
    <div
      className="h-8 w-24 animate-pulse rounded-md bg-neutral-200"
      aria-hidden="true"
    />
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-base font-semibold tracking-tight text-neutral-950"
          >
            <Newspaper className="size-5" aria-hidden="true" />
            <span>Vercel Daily</span>
          </Link>
          <nav aria-label="Primary" className="flex items-center gap-4 text-sm">
            <Link
              href="/"
              className="font-medium text-neutral-600 transition-colors hover:text-neutral-950"
            >
              Home
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center gap-1.5 font-medium text-neutral-600 transition-colors hover:text-neutral-950"
            >
              <Search className="size-3.5" aria-hidden="true" />
              Search
            </Link>
          </nav>
        </div>

        <Suspense fallback={<SubscriptionSkeleton />}>
          <SubscriptionIndicator />
        </Suspense>
      </div>
    </header>
  );
}
