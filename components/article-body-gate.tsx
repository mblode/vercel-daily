import { headers } from "next/headers";
import { ACCESS_HEADER } from "@/proxy";
import { getSubscriptionState } from "@/lib/subscription";
import type { Article } from "@/lib/types";
import { ArticleContent } from "./article-content";
import { PaywallSubscribeCta } from "./subscription-controls";

export async function ArticleBodyGate({ article }: { article: Article }) {
  const headerList = await headers();
  const accessHeader = headerList.get(ACCESS_HEADER);
  const { subscribed } = await getSubscriptionState();
  const hasFullAccess = accessHeader === "granted" && subscribed;

  if (hasFullAccess) {
    return <ArticleContent blocks={article.content} />;
  }

  const firstParagraph = article.content.find(
    (block): block is Extract<Article["content"][number], { type: "paragraph" }> =>
      block.type === "paragraph",
  );
  const teaser = firstParagraph?.text ?? article.excerpt;

  return (
    <div>
      <div className="relative">
        <p className="text-base leading-7 text-neutral-800">{teaser}</p>
        <div
          className="pointer-events-none mt-2 h-12 bg-gradient-to-t from-white to-transparent"
          aria-hidden="true"
        />
      </div>
      <PaywallSubscribeCta />
    </div>
  );
}

export function ArticleBodySkeleton() {
  return (
    <div className="space-y-4" aria-hidden="true">
      <div className="h-4 w-full animate-pulse rounded bg-neutral-200" />
      <div className="h-4 w-11/12 animate-pulse rounded bg-neutral-200" />
      <div className="h-4 w-4/5 animate-pulse rounded bg-neutral-200" />
    </div>
  );
}
