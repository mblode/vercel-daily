import Image from "next/image";
import Link from "next/link";
import { formatCategory, formatDate } from "@/lib/format";
import type { Article } from "@/lib/types";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-colors hover:border-neutral-300">
      <Link
        href={`/articles/${encodeURIComponent(article.slug)}`}
        className="flex h-full flex-col"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100">
          {article.image ? (
            <Image
              src={article.image}
              alt={article.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : null}
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 font-medium text-neutral-700">
              {formatCategory(article.category)}
            </span>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </div>
          <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-neutral-950 group-hover:underline">
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-neutral-600">
            {article.excerpt}
          </p>
          <div className="mt-auto pt-4 text-xs font-medium text-neutral-500">
            By {article.author.name}
          </div>
        </div>
      </Link>
    </article>
  );
}
