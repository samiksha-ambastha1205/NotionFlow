import { useEffect, useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { Navbar } from "../components/Navbar";
import { PageCard } from "../components/PageCard";
import { EmptyState } from "../components/EmptyState";
import { ListSkeleton } from "../components/LoadingSkeleton";
import * as searchApi from "../api/search";
import { Page } from "../types";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Page[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }
    setIsLoading(true);
    setHasSearched(true);
    const timeout = setTimeout(() => {
      searchApi
        .searchPages(query)
        .then(setResults)
        .finally(() => setIsLoading(false));
    }, 300);
    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <div className="flex">
      <Sidebar />
      <div className="min-h-screen flex-1">
        <Navbar title="Search" />
        <main className="mx-auto max-w-3xl px-8 py-8">
          <input
            autoFocus
            className="input-field"
            placeholder="Search pages by title or content…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <div className="mt-6">
            {isLoading ? (
              <ListSkeleton rows={3} />
            ) : hasSearched && results.length === 0 ? (
              <EmptyState icon="🔍" title="No matches" description={`Nothing found for "${query}". Try a different term.`} />
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {results.map((p) => (
                  <PageCard key={p.id} page={p} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
