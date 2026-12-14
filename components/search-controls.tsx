"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Loader2, Search, X } from "lucide-react";
import type { Category } from "@/lib/types";

interface SearchControlsProps {
  categories: Category[];
  initialQuery: string;
  initialCategory: string;
}

export function SearchControls({
  categories,
  initialQuery,
  initialCategory,
}: SearchControlsProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [isPending, startTransition] = useTransition();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const navigate = (nextQuery: string, nextCategory: string) => {
    const params = new URLSearchParams();
    const trimmed = nextQuery.trim();
    if (trimmed) params.set("q", trimmed);
    if (nextCategory) params.set("category", nextCategory);
    const qs = params.toString();
    startTransition(() => {
      router.replace(qs ? `/search?${qs}` : "/search", { scroll: false });
    });
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }

    const trimmed = value.trim();
    if (trimmed.length === 0) {
      if (initialQuery) {
        navigate("", category);
      }
      return;
    }

    if (trimmed.length >= 3) {
      debounceRef.current = setTimeout(() => {
        navigate(trimmed, category);
      }, 300);
    }
  };

  const handleCategoryChange = (nextCategory: string) => {
    setCategory(nextCategory);
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    navigate(query, nextCategory);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    navigate(query, category);
  };

  const handleClear = () => {
    setQuery("");
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    if (initialQuery) {
      navigate("", category);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search articles"
      className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
    >
      <div className="relative flex-1">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
          aria-hidden="true"
        />
        <input
          type="search"
          name="q"
          value={query}
          onChange={(event) => handleQueryChange(event.target.value)}
          placeholder="Search articles (auto-searches at 3+ characters)…"
          aria-label="Search articles"
          className="h-11 w-full rounded-lg border border-neutral-300 bg-white pl-10 pr-10 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
        />
        {query ? (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-neutral-400 hover:text-neutral-700"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <select
        name="category"
        value={category}
        onChange={(event) => handleCategoryChange(event.target.value)}
        aria-label="Filter by category"
        className="h-11 rounded-lg border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 focus:border-neutral-950 focus:outline-none sm:w-52"
      >
        <option value="">All categories</option>
        {categories.map((item) => (
          <option key={item.slug} value={item.slug}>
            {item.name} ({item.articleCount})
          </option>
        ))}
      </select>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-neutral-950 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-50"
      >
        {isPending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Searching…
          </>
        ) : (
          "Search"
        )}
      </button>
    </form>
  );
}
