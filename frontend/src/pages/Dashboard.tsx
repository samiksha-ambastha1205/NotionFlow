import { ReactNode, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "../components/Sidebar";
import { Navbar } from "../components/Navbar";
import { PageCard } from "../components/PageCard";
import { WorkspaceCard } from "../components/WorkspaceCard";
import { EmptyState } from "../components/EmptyState";
import { ListSkeleton } from "../components/LoadingSkeleton";
import { useAuth } from "../context/AuthContext";
import * as dashboardApi from "../api/dashboard";
import { DashboardData } from "../types";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    dashboardApi
      .getDashboard()
      .then(setData)
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="flex">
      <Sidebar />
      <div className="min-h-screen flex-1">
        <Navbar title={`Welcome back, ${user?.name?.split(" ")[0] ?? ""}`} />

        <main className="mx-auto max-w-5xl px-8 py-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StatCard label="Workspaces" value={data?.totals.workspaceCount} />
            <StatCard label="Pages" value={data?.totals.pageCount} />
            <StatCard label="Favorites" value={data?.favorites.length} />
            <StatCard label="Recent edits" value={data?.recentPages.length} />
          </div>

          <Section title="Recent pages">
            {isLoading ? (
              <ListSkeleton rows={3} />
            ) : data && data.recentPages.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {data.recentPages.map((p) => (
                  <PageCard key={p.id} page={p} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon="📄"
                title="No pages yet"
                description="Create a workspace, then add your first page to see it here."
                action={{ label: "Go to workspaces", onClick: () => navigate("/workspaces") }}
              />
            )}
          </Section>

          <Section title="Favorites">
            {isLoading ? (
              <ListSkeleton rows={2} />
            ) : data && data.favorites.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {data.favorites.map((p) => (
                  <PageCard key={p.id} page={{ ...p, isFavorited: true }} />
                ))}
              </div>
            ) : (
              <EmptyState icon="⭐" title="No favorites yet" description="Star a page to pin it here for quick access." />
            )}
          </Section>

          <Section title="Your workspaces">
            {isLoading ? (
              <ListSkeleton rows={2} />
            ) : data && data.workspaceSummary.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {data.workspaceSummary.map((w) => (
                  <WorkspaceCard key={w.id} workspace={w} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon="🗂️"
                title="No workspaces yet"
                description="Workspaces keep related pages together, like a project or a team."
                action={{ label: "Create a workspace", onClick: () => navigate("/workspaces") }}
              />
            )}
          </Section>
        </main>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value?: number }) {
  return (
    <div className="card p-4">
      <p className="text-xs font-medium text-muted-light dark:text-muted-dark">{label}</p>
      <p className="mt-1 font-display text-2xl font-semibold text-ink-light dark:text-ink-dark">{value ?? "—"}</p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-9">
      <h2 className="mb-3 font-display text-base font-semibold text-ink-light dark:text-ink-dark">{title}</h2>
      {children}
    </section>
  );
}
