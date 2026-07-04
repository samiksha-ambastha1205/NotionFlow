// Layered hills, a torii gate, and drifting clouds — the recurring visual
// motif tying the landing and auth screens together into one "village".
export function HillsBackdrop({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden ${compact ? "h-40" : "h-72"}`} aria-hidden>
      {/* sky clouds */}
      <div className="absolute inset-0">
        <svg className="absolute -top-2 left-0 w-[140%] animate-driftSlow opacity-70" viewBox="0 0 400 60" fill="none">
          <ellipse cx="60" cy="30" rx="50" ry="16" fill="#FFFDF6" />
          <ellipse cx="240" cy="20" rx="60" ry="14" fill="#FFFDF6" />
        </svg>
        <svg className="absolute top-6 left-0 w-[160%] animate-driftSlower opacity-50" viewBox="0 0 400 60" fill="none">
          <ellipse cx="140" cy="24" rx="46" ry="12" fill="#FFFDF6" />
          <ellipse cx="330" cy="30" rx="54" ry="14" fill="#FFFDF6" />
        </svg>
      </div>

      {/* far hill */}
      <svg className="absolute bottom-0 left-0 h-full w-full" viewBox="0 0 1200 280" preserveAspectRatio="none">
        <path d="M0 200 Q150 130 320 175 T650 160 T1000 190 T1200 165 V280 H0 Z" fill="#C7D9BE" />
      </svg>
      {/* mid hill */}
      <svg className="absolute bottom-0 left-0 h-full w-full" viewBox="0 0 1200 280" preserveAspectRatio="none">
        <path d="M0 230 Q200 175 420 215 T760 200 T1200 220 V280 H0 Z" fill="#9FBB93" />
      </svg>
      {/* near hill */}
      <svg className="absolute bottom-0 left-0 h-full w-full" viewBox="0 0 1200 280" preserveAspectRatio="none">
        <path d="M0 255 Q220 220 460 248 T900 235 T1200 250 V280 H0 Z" fill="#4F7A5B" />
      </svg>

      {/* torii gate */}
      <svg className="absolute bottom-6 right-[12%] h-24 w-24 md:h-28 md:w-28" viewBox="0 0 100 100" fill="none">
        <rect x="20" y="30" width="6" height="55" fill="#BE5138" />
        <rect x="74" y="30" width="6" height="55" fill="#BE5138" />
        <rect x="12" y="20" width="76" height="8" rx="2" fill="#BE5138" />
        <rect x="18" y="34" width="64" height="5" rx="2" fill="#BE5138" />
        <rect x="6" y="10" width="88" height="7" rx="3.5" fill="#8F3C28" />
      </svg>
    </div>
  );
}
