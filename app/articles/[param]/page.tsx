import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import {
  ArticleBodyGate,
  ArticleBodySkeleton,
} from "@/components/article-body-gate";
import {
  TrendingArticles,
  TrendingArticlesSkeleton,
} from "@/components/trending-articles";
import { getAllArticleSlugs, getArticleByParam } from "@/lib/api";
import { formatCategory, formatDate } from "@/lib/format";

export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs();
  return slugs.map((param) => ({ param }));
}

export async function generateMetadata({
  params,
}: PageProps<"/articles/[param]">): Promise<Metadata> {
  const { param } = await params;
  const article = await getArticleByParam(param);
  if (!article) {
    return {
      title: "Article Not Found",
      description: "The requested Vercel Daily article could not be found.",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      images: article.image ? [{ url: article.image, alt: article.title }] : undefined,
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: PageProps<"/articles/[param]">) {
  const { param } = await params;
  const article = await getArticleByParam(param);

  if (!article) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Vercel Daily
      </Link>

      <article className="mx-auto mt-8 max-w-3xl">
        <header>
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
            <Link
              href={`/search?category=${encodeURIComponent(article.category)}`}
              className="rounded-full bg-neutral-100 px-2.5 py-0.5 font-medium text-neutral-800 hover:bg-neutral-200"
            >
              {formatCategory(article.category)}
            </Link>
            <span>&middot;</span>
            <time dateTime={article.publishedAt}>
              {formatDate(article.publishedAt)}
            </time>
            <span>&middot;</span>
            <span className="font-medium text-neutral-700">
              By {article.author.name}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 text-lg leading-8 text-neutral-600">
            {article.excerpt}
          </p>
        </header>

        {article.image ? (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="mt-8">
          <Suspense fallback={<ArticleBodySkeleton />}>
            <ArticleBodyGate article={article} />
          </Suspense>
        </div>
      </article>

      <Suspense fallback={<TrendingArticlesSkeleton />}>
        <TrendingArticles excludeId={article.id} />
      </Suspense>
    </div>
  );
}
