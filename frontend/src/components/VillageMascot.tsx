import { useEffect, useRef, useState } from "react";

interface VillageMascotProps {
  className?: string;
}

// A small round-glasses mascot whose pupils track the cursor anywhere on the
// page. This is the "signature" visual for the auth screens — a quiet,
// hand-drawn counterpart to the washi-paper backdrop.
export function VillageMascot({ className = "" }: VillageMascotProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const maxOffset = 5.5; // px of pupil travel inside each lens

    function handleMove(e: MouseEvent) {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height * 0.32; // eyes sit above center
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.hypot(dx, dy) || 1;
      // Pupils reach full travel once the cursor is 260px away, and ease in
      // smoothly for anything closer so the gaze doesn't feel twitchy.
      const scale = Math.min(1, distance / 260);
      setPupil({ x: (dx / distance) * maxOffset * scale, y: (dy / distance) * maxOffset * scale });
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div ref={wrapperRef} className={`select-none ${className}`}>
      <svg viewBox="0 0 220 240" className="h-full w-full animate-sway" style={{ transformOrigin: "50% 95%" }}>
        {/* body / robe */}
        <path d="M40 238c-6-52 12-96 70-96s76 44 70 96z" fill="#7A9B76" />
        <path d="M40 238c-6-52 12-96 70-96s76 44 70 96z" fill="url(#robeShade)" opacity="0.5" />
        <defs>
          <linearGradient id="robeShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5F8460" />
            <stop offset="1" stopColor="#7A9B76" />
          </linearGradient>
        </defs>
        {/* collar */}
        <path d="M78 150l32 26 32-26" stroke="#F5EFDF" strokeWidth="6" fill="none" strokeLinecap="round" />

        {/* ears */}
        <path d="M56 92c-14-22-10-40 4-46 6 18 4 34-4 46z" fill="#E8C79A" />
        <path d="M164 92c14-22 10-40-4-46-6 18-4 34 4 46z" fill="#E8C79A" />

        {/* face */}
        <circle cx="110" cy="108" r="62" fill="#F3DDB6" />
        <ellipse cx="80" cy="128" rx="10" ry="6" fill="#EFAE8C" opacity="0.55" />
        <ellipse cx="140" cy="128" rx="10" ry="6" fill="#EFAE8C" opacity="0.55" />

        {/* glasses frame */}
        <circle cx="83" cy="102" r="30" fill="#FFFDF6" stroke="#5B4632" strokeWidth="5" />
        <circle cx="137" cy="102" r="30" fill="#FFFDF6" stroke="#5B4632" strokeWidth="5" />
        <path d="M113 100h-1" stroke="#5B4632" strokeWidth="5" strokeLinecap="round" />
        <path d="M53 100c-6-2-10 0-12 6" stroke="#5B4632" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M167 100c6-2 10 0 12 6" stroke="#5B4632" strokeWidth="5" fill="none" strokeLinecap="round" />

        {/* pupils — these move with the cursor */}
        <g style={{ transform: `translate(${pupil.x}px, ${pupil.y}px)`, transition: "transform 60ms linear" }}>
          <circle cx="83" cy="102" r="10" fill="#2C2A20" className="animate-blink" style={{ transformOrigin: "83px 102px" }} />
          <circle cx="137" cy="102" r="10" fill="#2C2A20" className="animate-blink" style={{ transformOrigin: "137px 102px" }} />
          <circle cx="86" cy="98" r="2.4" fill="#FFFDF6" />
          <circle cx="140" cy="98" r="2.4" fill="#FFFDF6" />
        </g>

        {/* mouth */}
        <path d="M100 138q10 8 20 0" stroke="#8A5A3C" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}
