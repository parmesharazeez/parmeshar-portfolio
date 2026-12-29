"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface AnimatedAvatarProps {
  src: string;
  alt: string;
}

const EFFECTS = [
  { id: "orbit", label: "Orbit" },
  { id: "scan", label: "Scan" },
  { id: "embers", label: "Embers" },
  { id: "pixels", label: "Pixels" },
] as const;

export function AnimatedAvatar({ src, alt }: AnimatedAvatarProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % EFFECTS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const current = EFFECTS[activeIdx];

  return (
    <div className="relative w-fit">
      {/* Subtle breathing ambient red aura behind PFP */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-2 rounded-[22px] bg-radial from-red-600/35 via-red-900/15 to-transparent blur-md transition-opacity duration-700 ${
          reducedMotion ? "opacity-40" : "pfp-aura-pulse"
        }`}
      />

      <button
        type="button"
        onClick={() => setActiveIdx((prev) => (prev + 1) % EFFECTS.length)}
        aria-label={`Profile avatar (${current.label} animation active — click to switch effect)`}
        title={`Click to switch avatar effect (${current.label})`}
        className="group relative block size-[clamp(6rem,26vw,8rem)] cursor-pointer overflow-visible rounded-2xl border border-white/15 bg-[#0e0b0b] p-0 shadow-[0_12px_36px_-12px_rgba(220,38,38,0.45)] transition-transform duration-500 ease-out hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
      >
        {/* Inner clipped portrait */}
        <span className="relative block size-full overflow-hidden rounded-2xl">
          <Image
            src={src}
            alt={alt}
            fill
            preload
            sizes="(max-width: 492px) 26vw, 128px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Effect 1: Subtle scanline sweep */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-red-400/25 to-transparent transition-opacity duration-500 ${
              current.id === "scan" && !reducedMotion
                ? "pfp-scanline opacity-100"
                : "opacity-0"
            }`}
          />

          {/* Effect 2: Floating crimson embers */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
              current.id === "embers" && !reducedMotion ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="pfp-ember absolute bottom-2 left-3 size-1.5 rounded-full bg-red-400/90" />
            <span
              className="pfp-ember absolute right-4 bottom-3 size-1 rounded-full bg-amber-300/80"
              style={{ animationDelay: "0.9s" }}
            />
            <span
              className="pfp-ember absolute bottom-1 left-1/2 size-1.5 rounded-full bg-red-500/85"
              style={{ animationDelay: "1.6s" }}
            />
          </span>
        </span>

        {/* Effect 0: Rotating orbital dot ring around frame */}
        <svg
          viewBox="0 0 144 144"
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-2 size-[calc(100%+1rem)] transition-opacity duration-500 ${
            current.id === "orbit" && !reducedMotion
              ? "opacity-100"
              : "opacity-0"
          }`}
        >
          <rect
            x="4"
            y="4"
            width="136"
            height="136"
            rx="20"
            fill="none"
            stroke="rgba(239,68,68,0.5)"
            strokeWidth="1.25"
            strokeDasharray="6 8"
            className="pfp-dash-march"
          />
        </svg>

        {/* Effect 1 overlay: Corner target brackets */}
        <svg
          viewBox="0 0 140 140"
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-1.5 size-[calc(100%+0.75rem)] transition-opacity duration-500 ${
            current.id === "scan" ? "opacity-100" : "opacity-0"
          }`}
        >
          <path d="M4 20V4h16" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          <path d="M120 4h16v16" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 120v16h16" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          <path d="M120 136h16v-16" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
        </svg>

        {/* Effect 3: Animated pixel-dot corner sparkles */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-1.5 transition-opacity duration-500 ${
            current.id === "pixels" && !reducedMotion ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="pfp-pixel-blink absolute -top-0.5 -left-0.5 size-2 rounded-[2px] bg-red-500" />
          <span
            className="pfp-pixel-blink absolute top-3 -right-1 size-1.5 rounded-[2px] bg-red-400"
            style={{ animationDelay: "0.4s" }}
          />
          <span
            className="pfp-pixel-blink absolute -bottom-0.5 -right-0.5 size-2 rounded-[2px] bg-red-500"
            style={{ animationDelay: "0.8s" }}
          />
          <span
            className="pfp-pixel-blink absolute bottom-3 -left-1 size-1.5 rounded-[2px] bg-white/80"
            style={{ animationDelay: "1.2s" }}
          />
        </span>

        {/* Subtle mode indicator pill on hover */}
        <span
          aria-hidden="true"
          className="font-gothic pointer-events-none absolute -bottom-2.5 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-[#0e0b0b]/95 px-2 py-0.5 text-[10px] tracking-wide text-red-400 opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100"
        >
          {current.label}
        </span>
      </button>
    </div>
  );
}
