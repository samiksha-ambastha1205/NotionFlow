import { useEffect, useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { Navbar } from "../components/Navbar";
import { EmptyState } from "../components/EmptyState";
import { ListSkeleton } from "../components/LoadingSkeleton";
import * as pagesApi from "../api/pages";
import { Page } from "../types";

export default function Archive() {
  const [pages, setPages] = useState<Page[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  function load() {
    setIsLoading(true);
    pagesApi
      .listArchivedPages()
      .then(setPages)
      .finally(() => setIsLoading(false));
  }

  useEffect(load, []);

  async function handleRestore(id: string) {
    await pagesApi.restorePage(id);
    load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Permanently delete this page?")) return;
    await pagesApi.deletePage(id);
    load();
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="min-h-screen flex-1">
        <Navbar title="Archive" />
        <main className="mx-auto max-w-3xl px-8 py-8">
          {isLoading ? (
            <ListSkeleton rows={3} />
          ) : pages.length > 0 ? (
            <div className="space-y-2">
              {pages.map((p) => (
                <div key={p.id} className="card flex items-center gap-3 px-4 py-3">
                  <span className="text-xl">{p.icon}</span>
                  <span className="flex-1 truncate font-medium text-ink-light dark:text-ink-dark">{p.title || "Untitled"}</span>
                  <button onClick={() => handleRestore(p.id)} className="btn-secondary text-xs">Restore</button>
                  <button onClick={() => handleDelete(p.id)} className="btn-secondary text-xs text-danger">Delete</button>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState icon="📦" title="Archive is empty" description="Pages you archive will show up here so you can restore or delete them later." />
          )}
        </main>
      </div>
    </div>
  );
}
