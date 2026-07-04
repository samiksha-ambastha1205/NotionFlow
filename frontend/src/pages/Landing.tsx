import { Link } from "react-router-dom";
import { HillsBackdrop } from "../components/HillsBackdrop";
import { VillageMascot } from "../components/VillageMascot";

const waypoints = [
  { mark: "壱", title: "Workspaces", desc: "Group related pages into quiet, focused rooms — one per project or season of work." },
  { mark: "弐", title: "Nested pages", desc: "Branch a big idea into linked sub-pages without ever losing the trail home." },
  { mark: "参", title: "Favorites", desc: "Mark the pages you visit daily so they're always one step from the gate." },
  { mark: "四", title: "Instant search", desc: "Wander back to any page by title or content in a fraction of a second." },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-canvas-light dark:bg-canvas-dark text-ink-light dark:text-ink-dark overflow-x-hidden">
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-accent font-display text-lg text-white">禅</div>
          <span className="font-display text-xl tracking-wide">NotionFlow</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="btn-secondary">Log in</Link>
          <Link to="/signup" className="btn-primary">Get started</Link>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl px-6 pb-0 pt-10 md:pt-16">
        <div className="relative z-10 mx-auto max-w-2xl text-center animate-fadeIn">
          <span className="brush-underline inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-accent">
            静かな仕事場 · a quiet workplace
          </span>
          <h1 className="mt-8 font-display text-4xl leading-[1.15] md:text-6xl">
            A village for your notes to settle in.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-light dark:text-muted-dark">
            NotionFlow organizes notes into workspaces and nested pages, laid out
            like paths through a small village — so your thinking has somewhere
            calm to live, without extra upkeep.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link to="/signup" className="btn-primary px-6 py-3 text-base">Start for free</Link>
            <Link to="/login" className="btn-secondary px-6 py-3 text-base">I have an account</Link>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-14 h-40 w-40 md:h-48 md:w-48">
          <VillageMascot className="h-full w-full" />
        </div>

        <div className="relative mt-4 h-72 md:h-80">
          <HillsBackdrop />
        </div>
      </main>

      <section className="relative z-10 bg-accent-soft/60 dark:bg-surface-dark px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center font-display text-2xl md:text-3xl">Four paths through the village</h2>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {waypoints.map((w) => (
              <div key={w.title} className="card p-6">
                <span className="font-display text-2xl text-torii">{w.mark}</span>
                <h3 className="mt-3 font-display text-lg">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-light dark:text-muted-dark">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-3 shadow-floating">
          <div className="flex items-center gap-1.5 px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-torii/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-star/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
          </div>
          <div className="grid grid-cols-4 gap-3 rounded-2xl bg-canvas-light dark:bg-canvas-dark p-5">
            <div className="col-span-1 space-y-2.5">
              <div className="h-3 w-3/4 rounded bg-accent/30" />
              <div className="h-3 w-2/3 rounded bg-border-light dark:bg-border-dark" />
              <div className="h-3 w-1/2 rounded bg-border-light dark:bg-border-dark" />
            </div>
            <div className="col-span-3 space-y-2.5 rounded-2xl bg-surface-light dark:bg-surface-dark p-5">
              <div className="h-4 w-1/3 rounded bg-ink-light/15 dark:bg-ink-dark/15" />
              <div className="h-3 w-full rounded bg-border-light dark:bg-border-dark" />
              <div className="h-3 w-5/6 rounded bg-border-light dark:bg-border-dark" />
              <div className="h-3 w-2/3 rounded bg-border-light dark:bg-border-dark" />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border-light dark:border-border-dark px-6 py-8 text-center text-xs text-muted-light dark:text-muted-dark">
        NotionFlow — a calm place to keep your notes.
      </footer>
    </div>
  );
}
