"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "parmeshar_portfolio_total_seconds";

function formatDuration(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
}

function ClockSpinnerIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className="size-3.5 animate-spin text-red-400 [animation-duration:3000ms]"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" strokeOpacity="0.4" />
      <path d="M8 4.5V8l2.2 1.4" strokeLinecap="round" />
    </svg>
  );
}

export function SessionTimer() {
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);

  useEffect(() => {
    let savedBase = 0;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? Number.parseInt(raw, 10) : 0;
      savedBase = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    } catch {
      savedBase = 0;
    }

    const startTime = Date.now();
    const interval = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const nextTotal = savedBase + elapsed;
      setSessionSeconds(elapsed);
      setTotalSeconds(nextTotal);
      try {
        window.localStorage.setItem(STORAGE_KEY, String(nextTotal));
      } catch {
        // Ignore storage quota errors
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const sessionFormatted = formatDuration(sessionSeconds);
  const totalFormatted = formatDuration(totalSeconds);

  return (
    <div id="timer" className="flex w-full flex-col items-center gap-3 text-center">
      <hr className="dotted-divider mb-3" />

      <p className="text-base text-foreground/80 sm:text-lg">
        You&apos;ve been browsing this website in current session for:
      </p>
      <div
        role="timer"
        aria-live="off"
        className="inline-flex h-8 items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 text-muted-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
      >
        <ClockSpinnerIcon />
        <span
          className="font-mono text-sm tracking-tight tabular-nums text-foreground/90"
          aria-label={`Session timer: ${sessionFormatted}`}
        >
          {sessionFormatted}
        </span>
      </div>

      <hr className="dotted-divider my-2 max-w-xs opacity-60" />

      <p className="text-base text-foreground/80 sm:text-lg">
        Total Time spent on this website:
      </p>
      <div
        role="timer"
        aria-live="off"
        className="inline-flex h-8 items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 text-muted-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
      >
        <ClockSpinnerIcon />
        <span
          className="font-mono text-sm tracking-tight tabular-nums text-foreground/90"
          aria-label={`Total timer: ${totalFormatted}`}
        >
          {totalFormatted}
        </span>
      </div>
    </div>
  );
}
