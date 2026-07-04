import { useNavigate } from "react-router-dom";
import { Workspace } from "../types";

export function WorkspaceCard({ workspace }: { workspace: Workspace }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/workspaces/${workspace.id}`)}
      className="card group flex w-full flex-col gap-3 p-5 text-left transition hover:-translate-y-0.5 hover:shadow-floating"
    >
      <span className="text-3xl">{workspace.emoji}</span>
      <div>
        <p className="font-display text-base font-semibold text-ink-light dark:text-ink-dark">{workspace.name}</p>
        <p className="mt-0.5 text-xs text-muted-light dark:text-muted-dark">
          {workspace._count?.pages ?? 0} {workspace._count?.pages === 1 ? "page" : "pages"}
        </p>
      </div>
    </button>
  );
}
