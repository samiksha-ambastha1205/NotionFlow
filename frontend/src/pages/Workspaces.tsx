import { FormEvent, useEffect, useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { Navbar } from "../components/Navbar";
import { WorkspaceCard } from "../components/WorkspaceCard";
import { EmptyState } from "../components/EmptyState";
import { ListSkeleton } from "../components/LoadingSkeleton";
import * as workspacesApi from "../api/workspaces";
import { Workspace } from "../types";
import { extractErrorMessage } from "../api/client";

const EMOJI_OPTIONS = ["🗂️", "🚀", "📚", "🎯", "💡", "🧠", "🛠️", "🌱"];

export default function Workspaces() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState(EMOJI_OPTIONS[0]);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function load() {
    setIsLoading(true);
    workspacesApi
      .listWorkspaces()
      .then(setWorkspaces)
      .finally(() => setIsLoading(false));
  }

  useEffect(load, []);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await workspacesApi.createWorkspace(name, emoji);
      setName("");
      setIsModalOpen(false);
      load();
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="min-h-screen flex-1">
        <Navbar title="Workspaces">
          <button onClick={() => setIsModalOpen(true)} className="btn-primary">
            + New workspace
          </button>
        </Navbar>

        <main className="mx-auto max-w-5xl px-8 py-8">
          {isLoading ? (
            <ListSkeleton rows={3} />
          ) : workspaces.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {workspaces.map((w) => (
                <WorkspaceCard key={w.id} workspace={w} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon="🗂️"
              title="Create your first workspace"
              description="Workspaces group related pages together, like a project, a team, or a season of your life."
              action={{ label: "New workspace", onClick: () => setIsModalOpen(true) }}
            />
          )}
        </main>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4" onClick={() => setIsModalOpen(false)}>
          <div className="card w-full max-w-sm p-6 animate-fadeIn" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-display text-lg font-semibold text-ink-light dark:text-ink-dark">New workspace</h2>
            <form onSubmit={handleCreate} className="mt-4 space-y-4">
              <div className="flex flex-wrap gap-2">
                {EMOJI_OPTIONS.map((e) => (
                  <button
                    type="button"
                    key={e}
                    onClick={() => setEmoji(e)}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border text-lg transition ${
                      emoji === e ? "border-accent bg-accent-soft dark:bg-accent/15" : "border-border-light dark:border-border-dark"
                    }`}
                  >
                    {e}
                  </button>
                ))}
              </div>
              <input
                autoFocus
                required
                className="input-field"
                placeholder="Workspace name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {error && <p className="text-sm text-danger">{error}</p>}
              <div className="flex gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary flex-1">
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">
                  {isSubmitting ? "Creating…" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
