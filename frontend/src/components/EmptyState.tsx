interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-light dark:border-border-dark px-6 py-16 text-center animate-fadeIn">
      <span className="mb-4 text-4xl">{icon}</span>
      <h3 className="text-base font-semibold text-ink-light dark:text-ink-dark">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-muted-light dark:text-muted-dark">{description}</p>
      {action && (
        <button onClick={action.onClick} className="btn-primary mt-5">
          {action.label}
        </button>
      )}
    </div>
  );
}
