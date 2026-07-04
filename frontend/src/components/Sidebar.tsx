import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: "🏠" },
  { to: "/workspaces", label: "Workspaces", icon: "🗂️" },
  { to: "/favorites", label: "Favorites", icon: "⭐" },
  { to: "/search", label: "Search", icon: "🔍" },
  { to: "/archive", label: "Archive", icon: "📦" },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-3 py-4">
      <div className="flex items-center gap-2 px-2 py-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent text-white font-display">
          禅
        </div>
        <span className="font-display text-lg tracking-wide">NotionFlow</span>
      </div>

      <nav className="mt-6 flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-accent-soft dark:bg-accent/15 text-accent"
                  : "text-muted-light dark:text-muted-dark hover:bg-canvas-light dark:hover:bg-canvas-dark hover:text-ink-light dark:hover:text-ink-dark"
              }`
            }
          >
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={() => navigate("/profile")}
        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-canvas-light dark:hover:bg-canvas-dark"
      >
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
          style={{ backgroundColor: user?.avatarColor ?? "#4F7A5B" }}
        >
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-ink-light dark:text-ink-dark">{user?.name}</p>
          <p className="truncate text-xs text-muted-light dark:text-muted-dark">{user?.email}</p>
        </div>
      </button>
      <button
        onClick={logout}
        className="mt-1 rounded-xl px-3 py-2 text-left text-sm font-medium text-muted-light dark:text-muted-dark transition hover:bg-canvas-light dark:hover:bg-canvas-dark hover:text-danger"
      >
        Log out
      </button>
    </aside>
  );
}
