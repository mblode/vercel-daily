import Link from "next/link";
import { getTrendingArticles } from "@/lib/api";
import { formatCategory, formatDate } from "@/lib/format";

export async function TrendingArticles({ excludeId }: { excludeId: string }) {
  const trending = await getTrendingArticles(excludeId);
  if (!trending.length) return null;

  return (
    <section
      aria-labelledby="trending-heading"
      className="mt-14 border-t border-neutral-200 pt-10"
    >
      <div className="flex items-baseline justify-between">
        <h2
          id="trending-heading"
          className="text-xl font-semibold tracking-tight text-neutral-950"
        >
          Trending on Vercel Daily
        </h2>
        <Link
          href="/search"
          className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
        >
          Browse all
        </Link>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {trending.map((article) => (
          <article
            key={article.id}
            className="flex flex-col rounded-xl border border-neutral-200 p-4 transition-colors hover:border-neutral-300"
          >
            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <span className="font-medium text-neutral-700">
                {formatCategory(article.category)}
              </span>
              <span>&middot;</span>
              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt)}
              </time>
            </div>
            <h3 className="mt-2 text-sm font-semibold leading-snug text-neutral-950">
              <Link
                href={`/articles/${encodeURIComponent(article.slug)}`}
                className="hover:underline"
              >
                {article.title}
              </Link>
            </h3>
            <p className="mt-2 line-clamp-2 text-xs leading-5 text-neutral-600">
              {article.excerpt}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function TrendingArticlesSkeleton() {
  return (
    <section className="mt-14 border-t border-neutral-200 pt-10" aria-hidden="true">
      <div className="h-6 w-52 animate-pulse rounded bg-neutral-200" />
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-32 animate-pulse rounded-xl border border-neutral-200 bg-neutral-50"
          />
        ))}
      </div>
    </section>
  );
}
