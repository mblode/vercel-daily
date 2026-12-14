import Link from "next/link";
import { ArrowRight, Radio } from "lucide-react";
import { getBreakingNews } from "@/lib/api";
import { formatCategory } from "@/lib/format";

export async function BreakingNewsBanner() {
  const breaking = await getBreakingNews();
  if (!breaking) return null;

  return (
    <div
      role="region"
      aria-label="Breaking news"
      className="border-b border-neutral-200 bg-neutral-950 text-white"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex min-w-0 items-start gap-3 sm:items-center">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-red-600 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
            <Radio className="size-3" aria-hidden="true" />
            {breaking.urgent ? "Breaking" : "Latest"}
          </span>
          <div className="min-w-0 text-sm">
            <span className="font-medium text-white">{breaking.headline}</span>
            <span className="ml-2 hidden text-neutral-400 md:inline">
              {formatCategory(breaking.category)}
            </span>
          </div>
        </div>
        <Link
          href={`/articles/${encodeURIComponent(breaking.articleId)}`}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-neutral-200 underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          Read story
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function BreakingNewsSkeleton() {
  return (
    <div className="border-b border-neutral-200 bg-neutral-950">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <div className="h-5 w-16 animate-pulse rounded-full bg-neutral-800" />
        <div className="h-4 w-72 max-w-full animate-pulse rounded bg-neutral-800" />
      </div>
    </div>
  );
}
