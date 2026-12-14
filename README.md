# Vercel Daily

A Next.js 16 news publication built with React Server Components, Cache Components (`use cache`), Suspense streaming, Server Actions, and `proxy.ts` access control.

## Features

- **Homepage (`/`)**: Cached hero and 6 featured articles (`use cache` + `cacheLife`) paired with a dynamically streamed breaking news banner inside `<Suspense>`.
- **Article Detail (`/articles/[param]`)**: Supports slugs and IDs with dynamic Open Graph metadata, server-enforced paywall gating via `proxy.ts` and `ArticleBodyGate`, full 6-block structured content rendering for subscribers, and dynamically streamed trending articles.
- **Search (`/search`)**: Server-side keyword and category filtering persisted in URL query parameters (`q`, `category`), debounced auto-search at 3+ characters, explicit Enter/button submit, default recent articles, 5-result cap, and empty/loading states.
- **Session Subscription**: Anonymous cookie-backed subscription backed by the Vercel Daily News API via Server Actions (`subscribeAction`, `unsubscribeAction`).

## Environment Variables

Copy `.env.example` to `.env.local` and set:

- `VERCEL_DAILY_API_URL` — Base URL of the Vercel Daily News API (defaults to `https://vercel-daily-news-api.vercel.app/api`).
- `VERCEL_DAILY_API_BYPASS_TOKEN` — Deployment Protection bypass token sent in `x-vercel-protection-bypass`.

## Scripts

```bash
bun install
bun run dev
bun run build
bun run start
```
