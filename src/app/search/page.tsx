import { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults, SearchPageContent } from "@/components/volleyball/SearchResults";
import { buildSearchIndex, staticResults, seasonalResults } from "@/data/search-index";

export const metadata: Metadata = {
  title: "Search Volleyball Legends Wiki",
  description: "Search Volleyball Legends codes, styles, abilities, updates, guides, tools, and source-labeled wiki pages.",
  alternates: { canonical: "/search" },
};


export default function SearchPage() {
  return (
    <Suspense fallback={<SearchPageContent query="" results={[seasonalResults[0], ...staticResults]} />}>
      <SearchResults index={buildSearchIndex()} suggested={[seasonalResults[0], ...staticResults]} />
    </Suspense>
  );
}
