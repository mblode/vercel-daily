import { cacheLife, cacheTag } from "next/cache";
import type {
  Article,
  BreakingNews,
  Category,
  PaginationMeta,
  PublicationConfig,
  Subscription,
} from "./types";

const API_BASE_URL = (
  process.env.VERCEL_DAILY_API_URL ?? "https://vercel-daily-news-api.vercel.app/api"
).replace(/\/$/, "");

function getBypassToken(): string {
  return (
    process.env.VERCEL_DAILY_API_BYPASS_TOKEN ??
    process.env.BYPASS_SECRET ??
    ""
  );
}

export class ApiError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

interface Envelope<T> {
  success: boolean;
  data?: T;
  meta?: { pagination?: PaginationMeta };
  error?: { code?: string; message?: string };
}

async function apiFetch<T>(
  path: string,
  options: {
    method?: string;
    subscriptionToken?: string;
    cache?: RequestCache;
  } = {},
): Promise<{ data: T; headers: Headers; meta?: { pagination?: PaginationMeta } }> {
  const headers = new Headers({
    Accept: "application/json",
  });
  const bypass = getBypassToken();
  if (bypass) {
    headers.set("x-vercel-protection-bypass", bypass);
  }
  if (options.subscriptionToken) {
    headers.set("x-subscription-token", options.subscriptionToken);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method ?? "GET",
    headers,
    cache: options.cache,
  });

  const payload = (await response.json().catch(() => null)) as Envelope<T> | null;

  if (!response.ok || !payload?.success || payload.data === undefined) {
    throw new ApiError(
      payload?.error?.message ?? `Request failed (${response.status})`,
      response.status,
      payload?.error?.code,
    );
  }

  return { data: payload.data, headers: response.headers, meta: payload.meta };
}

export async function getFeaturedArticles(): Promise<Article[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");

  const { data: featured } = await apiFetch<Article[]>("/articles?featured=true&limit=6");
  if (featured.length >= 6) {
    return featured;
  }

  const { data: recent } = await apiFetch<Article[]>("/articles?limit=12");
  const seen = new Set(featured.map((article) => article.id));
  return [...featured, ...recent.filter((article) => !seen.has(article.id))].slice(0, 6);
}

export async function getRecentArticles(limit = 6): Promise<Article[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");

  const { data } = await apiFetch<Article[]>(`/articles?limit=${limit}`);
  return data;
}

export async function getAllArticleSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");

  const { data } = await apiFetch<Article[]>("/articles?limit=50");
  return data.map((article) => article.slug);
}

export async function getArticleByParam(param: string): Promise<Article | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles", `article-${param}`);

  try {
    const { data } = await apiFetch<Article>(`/articles/${encodeURIComponent(param)}`);
    return data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");

  const { data } = await apiFetch<Category[]>("/categories");
  return data;
}

export async function getPublicationConfig(): Promise<PublicationConfig> {
  "use cache";
  cacheLife("hours");
  cacheTag("config");

  const { data } = await apiFetch<PublicationConfig>("/publication/config");
  return data;
}

export async function getBreakingNews(): Promise<BreakingNews | null> {
  try {
    const { data } = await apiFetch<BreakingNews>("/breaking-news", {
      cache: "no-store",
    });
    return data;
  } catch {
    return null;
  }
}

export async function getTrendingArticles(excludeId?: string): Promise<Article[]> {
  const query = excludeId ? `?exclude=${encodeURIComponent(excludeId)}` : "";
  try {
    const { data } = await apiFetch<Article[]>(`/articles/trending${query}`, {
      cache: "no-store",
    });
    return data.slice(0, 4);
  } catch {
    return [];
  }
}

export async function searchArticles(params: {
  search?: string;
  category?: string;
  limit?: number;
}): Promise<Article[]> {
  const qs = new URLSearchParams();
  if (params.search?.trim()) qs.set("search", params.search.trim());
  if (params.category?.trim()) qs.set("category", params.category.trim());
  qs.set("limit", String(params.limit ?? 5));

  const { data } = await apiFetch<Article[]>(`/articles?${qs.toString()}`, {
    cache: "no-store",
  });
  return data;
}

export async function createSubscription(): Promise<{
  token: string;
  subscription: Subscription;
}> {
  const { data, headers } = await apiFetch<Subscription>("/subscription/create", {
    method: "POST",
    cache: "no-store",
  });
  const token = headers.get("x-subscription-token") ?? data.token;
  return { token, subscription: data };
}

export async function getSubscription(token: string): Promise<Subscription | null> {
  try {
    const { data } = await apiFetch<Subscription>("/subscription", {
      subscriptionToken: token,
      cache: "no-store",
    });
    return data;
  } catch (error) {
    if (error instanceof ApiError && (error.status === 400 || error.status === 404)) {
      return null;
    }
    throw error;
  }
}

export async function activateSubscription(token: string): Promise<Subscription> {
  const { data } = await apiFetch<Subscription>("/subscription", {
    method: "POST",
    subscriptionToken: token,
    cache: "no-store",
  });
  return data;
}

export async function deactivateSubscription(token: string): Promise<Subscription | null> {
  try {
    const { data } = await apiFetch<Subscription>("/subscription", {
      method: "DELETE",
      subscriptionToken: token,
      cache: "no-store",
    });
    return data;
  } catch (error) {
    if (error instanceof ApiError && (error.status === 400 || error.status === 404)) {
      return null;
    }
    throw error;
  }
}
