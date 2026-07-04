import { useEffect, useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { Navbar } from "../components/Navbar";
import { PageCard } from "../components/PageCard";
import { EmptyState } from "../components/EmptyState";
import { ListSkeleton } from "../components/LoadingSkeleton";
import * as favoritesApi from "../api/favorites";
import { Page } from "../types";

export default function Favorites() {
  const [pages, setPages] = useState<Page[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    favoritesApi
      .listFavorites()
      .then(setPages)
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="flex">
      <Sidebar />
      <div className="min-h-screen flex-1">
        <Navbar title="Favorites" />
        <main className="mx-auto max-w-5xl px-8 py-8">
          {isLoading ? (
            <ListSkeleton rows={3} />
          ) : pages.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {pages.map((p) => (
                <PageCard key={p.id} page={{ ...p, isFavorited: true }} />
              ))}
            </div>
          ) : (
            <EmptyState icon="⭐" title="No favorites yet" description="Star any page from its editor to pin it here." />
          )}
        </main>
      </div>
    </div>
  );
}
