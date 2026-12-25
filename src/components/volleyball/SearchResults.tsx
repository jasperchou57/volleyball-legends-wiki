"use client";

import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useCurrentTime } from "./useCurrentTime";

export type SearchResult = {
  title: string;
  href: string;
  type: string;
  source: string;
  summary: string;
  keywords: string[];
  expiry?: { at: string; href: string };
};

function matches(result: SearchResult, query: string) {
  const haystack = [result.title, result.type, result.source, result.summary, ...result.keywords]
    .join(" ")
    .toLowerCase();

  return query
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

export function SearchResults({ index, suggested }: { index: SearchResult[]; suggested: SearchResult[] }) {
  const params = useSearchParams();
  const query = (params.get("q") ?? "").trim().toLowerCase();
  const now = useCurrentTime();
  const results = query ? index.filter((result) => matches(result, query)).slice(0, 30).map(result =>
    result.expiry && now !== null && now >= Date.parse(result.expiry.at)
      ? { ...result, type: "Expired code", href: result.expiry.href }
      : result
  ) : suggested;
  return <SearchPageContent query={query} results={results} />;
}

export function SearchPageContent({ query, results }: { query: string; results: SearchResult[] }) {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-white">Search</span>
      </div>

      <section className="mt-6 rounded-[2rem] border border-border bg-surface/80 p-6 md:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent-teal/20 bg-accent-teal/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-teal">
          <Search className="h-4 w-4" />
          Site search
        </div>
        <h1 className="mt-4 text-4xl font-heading font-black text-white md:text-5xl">
          Search Volleyball Legends Wiki
        </h1>
        <form action="/search" className="mt-6 flex flex-col gap-3 rounded-3xl border border-white/10 bg-background/70 p-3 sm:flex-row">
          <label className="sr-only" htmlFor="search-page-query">
            Search query
          </label>
          <input
            key={query}
            id="search-page-query"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Search codes, styles, abilities, pity, updates..."
            className="min-h-12 flex-1 rounded-2xl border border-white/10 bg-background px-4 text-sm text-white outline-none transition placeholder:text-muted focus:border-accent-teal"
          />
          <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-accent-orange to-accent-teal px-5 text-sm font-semibold text-white">
            <Search className="h-4 w-4" />
            Search
          </button>
        </form>
        <p className="mt-3 text-sm leading-6 text-muted">
          Find codes, style guides, patch notes, and tools.
        </p>
      </section>

      <section className="mt-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
              {query ? "Search results" : "Suggested starting points"}
            </p>
            <h2 className="mt-2 break-words text-2xl font-heading font-bold text-white">
              {query ? `${results.length} result${results.length === 1 ? "" : "s"} for "${query}"` : "Popular pages"}
            </h2>
          </div>
        </div>

        <div className="grid gap-4">
          {results.map((result) => (
            <Link key={`${result.type}-${result.href}-${result.title}`} href={result.href} className="block rounded-3xl border border-border bg-surface/80 p-5 transition hover:border-white/25">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="min-w-0 break-words text-xl font-heading font-bold text-white">{result.title}</h3>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full border border-white/10 px-3 py-1 uppercase tracking-[0.16em] text-muted">{result.type}</span>
                  <span className="rounded-full border border-white/10 px-3 py-1 uppercase tracking-[0.16em] text-muted">{result.source}</span>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">{result.summary}</p>
            </Link>
          ))}
        </div>

        {results.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/15 bg-background/45 p-8 text-center text-sm text-muted">
            No matching page found. Try a shorter query such as codes, Encho, pity, tier list, or next update.
          </div>
        ) : null}
      </section>
    </div>
  );
}
