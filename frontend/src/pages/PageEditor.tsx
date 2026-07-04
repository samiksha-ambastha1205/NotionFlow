import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Sidebar } from "../components/Sidebar";
import { Navbar } from "../components/Navbar";
import * as pagesApi from "../api/pages";
import * as favoritesApi from "../api/favorites";
import { Page } from "../types";

type SaveState = "idle" | "saving" | "saved";

export default function PageEditor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [page, setPage] = useState<Page | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (!id) return;
    pagesApi.getPage(id).then((p) => {
      setPage(p);
      setTitle(p.title);
      setContent(p.content);
    });
  }, [id]);

  const persist = useCallback(
    (nextTitle: string, nextContent: string) => {
      if (!id) return;
      setSaveState("saving");
      pagesApi.updatePage(id, { title: nextTitle, content: nextContent }).then(() => {
        setSaveState("saved");
      });
    },
    [id]
  );

  function scheduleSave(nextTitle: string, nextContent: string) {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => persist(nextTitle, nextContent), 700);
  }

  async function toggleFavorite() {
    if (!page) return;
    if (page.isFavorited) {
      await favoritesApi.removeFavorite(page.id);
    } else {
      await favoritesApi.addFavorite(page.id);
    }
    setPage({ ...page, isFavorited: !page.isFavorited });
  }

  async function handleArchive() {
    if (!id) return;
    await pagesApi.archivePage(id);
    navigate(`/workspaces/${page?.workspaceId}`);
  }

  async function handleDelete() {
    if (!id || !confirm("Delete this page permanently? Sub-pages will be deleted too.")) return;
    await pagesApi.deletePage(id);
    navigate(`/workspaces/${page?.workspaceId}`);
  }

  if (!page) {
    return (
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-8">
          <div className="skeleton h-8 w-1/3" />
          <div className="skeleton mt-4 h-40 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="min-h-screen flex-1">
        <Navbar title="Editing">
          <span className="text-xs text-muted-light dark:text-muted-dark">
            {saveState === "saving" ? "Saving…" : saveState === "saved" ? "Saved" : ""}
          </span>
          <button onClick={toggleFavorite} className="btn-secondary" aria-label="Toggle favorite">
            {page.isFavorited ? <span className="text-star">★ Favorited</span> : "☆ Favorite"}
          </button>
          <button onClick={handleArchive} className="btn-secondary">Archive</button>
          <button onClick={handleDelete} className="btn-secondary text-danger">Delete</button>
        </Navbar>

        <main className="mx-auto max-w-3xl px-8 py-10">
          <input
            className="w-full bg-transparent font-display text-3xl font-semibold text-ink-light dark:text-ink-dark outline-none placeholder:text-muted-light/60"
            value={title}
            placeholder="Untitled"
            onChange={(e) => {
              setTitle(e.target.value);
              scheduleSave(e.target.value, content);
            }}
          />
          <textarea
            className="mt-6 min-h-[50vh] w-full resize-none bg-transparent text-base leading-relaxed text-ink-light dark:text-ink-dark outline-none placeholder:text-muted-light/60"
            value={content}
            placeholder="Start writing…"
            onChange={(e) => {
              setContent(e.target.value);
              scheduleSave(title, e.target.value);
            }}
          />

          {page.children && page.children.length > 0 && (
            <div className="mt-10 border-t border-border-light dark:border-border-dark pt-6">
              <h3 className="mb-3 text-sm font-semibold text-muted-light dark:text-muted-dark">Sub-pages</h3>
              <div className="space-y-2">
                {page.children.map((child) => (
                  <button
                    key={child.id}
                    onClick={() => navigate(`/pages/${child.id}`)}
                    className="card flex w-full items-center gap-3 px-4 py-2.5 text-left"
                  >
                    <span>{child.icon}</span>
                    <span className="text-sm font-medium">{child.title || "Untitled"}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
