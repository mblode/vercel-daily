import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import {
  BreakingNewsBanner,
  BreakingNewsSkeleton,
} from "@/components/breaking-news-banner";
import { getFeaturedArticles } from "@/lib/api";
import { formatCategory, formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Featured engineering stories, product launches, and breaking developer news from Vercel Daily.",
  openGraph: {
    title: "Vercel Daily — Modern Web & Cloud News",
    description:
      "Featured engineering stories, product launches, and breaking developer news from Vercel Daily.",
    type: "website",
  },
};

export default async function HomePage() {
  const featured = await getFeaturedArticles();
  const lead = featured[0];

  return (
    <div>
      <Suspense fallback={<BreakingNewsSkeleton />}>
        <BreakingNewsBanner />
      </Suspense>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {lead ? (
          <section
            aria-labelledby="hero-heading"
            className="grid items-center gap-8 border-b border-neutral-200 pb-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs text-neutral-500">
                <span className="rounded-full bg-neutral-950 px-2.5 py-0.5 font-medium text-white">
                  Lead Story
                </span>
                <span className="font-medium text-neutral-700">
                  {formatCategory(lead.category)}
                </span>
                <span>&middot;</span>
                <time dateTime={lead.publishedAt}>{formatDate(lead.publishedAt)}</time>
              </div>
              <h1
                id="hero-heading"
                className="mt-4 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
              >
                {lead.title}
              </h1>
              <p className="mt-4 text-base leading-7 text-neutral-600">
                {lead.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href={`/articles/${encodeURIComponent(lead.slug)}`}
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-neutral-950 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                >
                  Read lead story
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <span className="text-sm text-neutral-500">
                  By {lead.author.name}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Link
                href={`/articles/${encodeURIComponent(lead.slug)}`}
                className="group relative block aspect-[16/10] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100"
              >
                {lead.image ? (
                  <Image
                    src={lead.image}
                    alt={lead.title}
                    fill
                    priority
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : null}
              </Link>
            </div>
          </section>
        ) : null}

        <section aria-labelledby="featured-heading" className="pt-12">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <h2
                id="featured-heading"
                className="text-2xl font-semibold tracking-tight text-neutral-950"
              >
                Featured Articles
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                Essential reads across engineering, product releases, and customer stories.
              </p>
            </div>
            <Link
              href="/search"
              className="shrink-0 text-sm font-medium text-neutral-700 underline-offset-4 hover:text-neutral-950 hover:underline"
            >
              Search archive &rarr;
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
