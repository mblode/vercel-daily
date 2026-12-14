import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArticleCard } from "@/components/article-card";
import { SearchControls } from "@/components/search-controls";
import { getCategories, getRecentArticles, searchArticles } from "@/lib/api";
import { formatCategory } from "@/lib/format";
import type { Category } from "@/lib/types";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search Vercel Daily articles by keyword and category with shareable URL filters.",
  openGraph: {
    title: "Search Articles | Vercel Daily",
    description:
      "Search Vercel Daily articles by keyword and category with shareable URL filters.",
    type: "website",
  },
};

function firstParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

async function SearchWorkspace({
  searchParams,
  categories,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  categories: Category[];
}) {
  const resolved = await searchParams;
  const query = firstParam(resolved.q).trim();
  const category = firstParam(resolved.category).trim();
  const hasFilters = Boolean(query || category);

  const articles = hasFilters
    ? await searchArticles({ search: query, category, limit: 5 })
    : await getRecentArticles(6);

  return (
    <>
      <SearchControls
        categories={categories}
        initialQuery={query}
        initialCategory={category}
      />

      <section aria-live="polite" className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-neutral-600">
          {hasFilters ? (
            <p>
              Showing {articles.length} {articles.length === 1 ? "result" : "results"}
              {query ? <> for <strong className="text-neutral-950">“{query}”</strong></> : null}
              {category ? <> in <strong className="text-neutral-950">{formatCategory(category)}</strong></> : null}
            </p>
          ) : (
            <p>Recent articles</p>
          )}

          {hasFilters ? (
            <Link
              href="/search"
              className="text-xs font-medium text-neutral-700 underline underline-offset-4 hover:text-neutral-950"
            >
              Reset filters
            </Link>
          ) : null}
        </div>

        {articles.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 px-6 py-12 text-center">
            <h2 className="text-base font-semibold text-neutral-950">
              No matching articles found
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Try a different keyword or clear the category filter to browse recent stories.
            </p>
            <Link
              href="/search"
              className="mt-5 inline-flex h-9 items-center rounded-md bg-neutral-950 px-4 text-xs font-medium text-white hover:bg-neutral-800"
            >
              Show recent articles
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function SearchFallback({ categories }: { categories: Category[] }) {
  return (
    <div>
      <SearchControls
        categories={categories}
        initialQuery=""
        initialCategory=""
      />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-72 animate-pulse rounded-xl border border-neutral-200 bg-neutral-50"
          />
        ))}
      </div>
    </div>
  );
}

export default async function SearchPage({
  searchParams,
}: PageProps<"/search">) {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-950">
          Search Vercel Daily
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Filter stories by keyword or category. URL parameters stay in sync for sharing and refreshes.
        </p>
      </div>

      <Suspense fallback={<SearchFallback categories={categories} />}>
        <SearchWorkspace searchParams={searchParams} categories={categories} />
      </Suspense>
    </div>
  );
}
