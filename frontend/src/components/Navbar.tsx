import { ReactNode } from "react";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="flex items-center justify-between border-b border-border-light dark:border-border-dark bg-canvas-light/80 dark:bg-canvas-dark/80 px-8 py-5 backdrop-blur">
      <h1 className="font-display text-xl font-semibold text-ink-light dark:text-ink-dark">{title}</h1>
      <div className="flex items-center gap-3">
        {children}
        <ThemeToggle />
      </div>
    </header>
  );
}
