import { FormEvent, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Sidebar } from "../components/Sidebar";
import { Navbar } from "../components/Navbar";
import { EmptyState } from "../components/EmptyState";
import { ListSkeleton } from "../components/LoadingSkeleton";
import * as workspacesApi from "../api/workspaces";
import * as pagesApi from "../api/pages";
import { Workspace } from "../types";
import { extractErrorMessage } from "../api/client";

export default function WorkspacePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  function load() {
    if (!id) return;
    setIsLoading(true);
    workspacesApi
      .getWorkspace(id)
      .then(setWorkspace)
      .finally(() => setIsLoading(false));
  }

  useEffect(load, [id]);

  async function handleCreatePage(e: FormEvent) {
    e.preventDefault();
    if (!id) return;
    setError(null);
    try {
      const page = await pagesApi.createPage({ title: title || "Untitled", workspaceId: id });
      navigate(`/pages/${page.id}`);
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  async function handleDeleteWorkspace() {
    if (!id || !confirm("Delete this workspace and all of its pages? This cannot be undone.")) return;
    await workspacesApi.deleteWorkspace(id);
    navigate("/workspaces");
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="min-h-screen flex-1">
        <Navbar title={workspace ? `${workspace.emoji} ${workspace.name}` : "Workspace"}>
          <button onClick={() => setIsCreating(true)} className="btn-primary">
            + New page
          </button>
          <button onClick={handleDeleteWorkspace} className="btn-secondary text-danger">
            Delete
          </button>
        </Navbar>

        <main className="mx-auto max-w-5xl px-8 py-8">
          {isCreating && (
            <form onSubmit={handleCreatePage} className="card mb-6 flex gap-2 p-3">
              <input
                autoFocus
                className="input-field"
                placeholder="Page title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <button type="submit" className="btn-primary shrink-0">Create</button>
              <button type="button" onClick={() => setIsCreating(false)} className="btn-secondary shrink-0">Cancel</button>
            </form>
          )}
          {error && <p className="mb-4 text-sm text-danger">{error}</p>}

          {isLoading ? (
            <ListSkeleton rows={3} />
          ) : workspace && workspace.pages && workspace.pages.length > 0 ? (
            <div className="space-y-2">
              {workspace.pages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => navigate(`/pages/${page.id}`)}
                  className="card flex w-full items-center gap-3 px-4 py-3 text-left transition hover:-translate-y-0.5 hover:shadow-floating"
                >
                  <span className="text-xl">{page.icon}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-ink-light dark:text-ink-dark">{page.title || "Untitled"}</p>
                    {page.children && page.children.length > 0 && (
                      <p className="text-xs text-muted-light dark:text-muted-dark">{page.children.length} sub-page{page.children.length > 1 ? "s" : ""}</p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <EmptyState
              icon="📄"
              title="This workspace is empty"
              description="Add your first page to start organizing your notes."
              action={{ label: "New page", onClick: () => setIsCreating(true) }}
            />
          )}
        </main>
      </div>
    </div>
  );
}
