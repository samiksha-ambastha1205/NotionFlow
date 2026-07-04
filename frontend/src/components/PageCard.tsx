import { useNavigate } from "react-router-dom";
import { Page } from "../types";

function timeAgo(dateStr: string) {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

export function PageCard({ page }: { page: Page }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/pages/${page.id}`)}
      className="card group flex w-full flex-col items-start gap-2 p-4 text-left transition hover:-translate-y-0.5 hover:shadow-floating"
    >
      <div className="flex w-full items-center justify-between">
        <span className="text-2xl">{page.icon}</span>
        {page.isFavorited && <span className="text-star">★</span>}
      </div>
      <p className="line-clamp-1 font-display text-sm font-semibold text-ink-light dark:text-ink-dark">
        {page.title || "Untitled"}
      </p>
      {page.workspace && (
        <span className="text-xs text-muted-light dark:text-muted-dark">
          {page.workspace.emoji} {page.workspace.name}
        </span>
      )}
      <span className="text-xs text-muted-light dark:text-muted-dark">Edited {timeAgo(page.updatedAt)}</span>
    </button>
  );
}
