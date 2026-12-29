"use client";

import { useState } from "react";
import type { ActionLink } from "@/data/portfolio";

const PIXEL_PATTERNS: Record<ActionLink["icon"], number[][]> = {
  github: [
    [0, 1, 1, 1, 0],
    [1, 1, 1, 1, 1],
    [1, 0, 1, 0, 1],
    [1, 1, 1, 1, 1],
    [0, 1, 0, 1, 0],
  ],
  mail: [
    [1, 1, 1, 1, 1],
    [1, 1, 0, 1, 1],
    [1, 0, 1, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1],
  ],
  linkedin: [
    [1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [1, 0, 1, 1, 0],
    [1, 0, 1, 0, 1],
    [1, 0, 1, 0, 1],
  ],
  substack: [
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1],
  ],
};

function DotMatrixGlyph({ icon }: { icon: ActionLink["icon"] }) {
  const pattern = PIXEL_PATTERNS[icon];
  return (
    <span className="flex flex-col items-center justify-center gap-[2px]" aria-hidden="true">
      {pattern.map((row, rowIdx) => (
        <span key={rowIdx} className="flex gap-[2px]">
          {row.map((lit, colIdx) => (
            <span
              key={colIdx}
              style={lit ? { animationDelay: `${(rowIdx + colIdx) * 90}ms` } : undefined}
              className={
                lit
                  ? "inline-block size-[3px] animate-nudge bg-white"
                  : "inline-block size-[3px] bg-white/25"
              }
            />
          ))}
        </span>
      ))}
    </span>
  );
}

export function PixelBadgeButton({ action, compact = false }: { action: ActionLink; compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const badgeClasses = action.icon === "linkedin"
    ? "bg-[#1764a3] ring-1 ring-inset ring-sky-300/20"
    : action.variant === "red" ? "bg-red-600" : "bg-white/15";
  const layout = compact
    ? "max-sm:justify-center max-sm:gap-1.5 max-sm:px-1 max-sm:text-[clamp(12px,3.3vw,14px)] max-[375px]:h-auto max-[375px]:flex-col max-[375px]:py-1.5"
    : "";
  const isMailto = action.href.startsWith("mailto:");

  const handleClick = async () => {
    if (!isMailto) return;
    const email = action.href.replace(/^mailto:/i, "").split("?")[0];
    if (!email || !navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <a
      href={action.href}
      onClick={handleClick}
      {...(isMailto || action.href.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
      aria-label={isMailto ? `${action.label} (${action.href.replace(/^mailto:/i, "")})` : undefined}
      title={isMailto ? `Email ${action.href.replace(/^mailto:/i, "")} (also copies address)` : undefined}
      className={`group relative flex h-[44px] cursor-pointer items-center gap-2 rounded-[10px] border border-white/10 bg-white/[0.06] pr-3 pl-12 text-sm sm:pr-5 sm:pl-[56px] font-medium tracking-tight text-white no-underline shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_8px_24px_-8px_rgba(220,38,38,0.4)] transition-all duration-300 ease-out hover:scale-[1.03] hover:border-red-500/50 hover:bg-red-500/10 active:scale-[0.98] ${layout}`}
    >
      <span
        className={`absolute inset-y-0 left-1.5 my-auto flex size-8 sm:left-2.5 sm:size-9 items-center justify-center rounded-[5px] shadow-sm transition-transform duration-300 group-hover:scale-105 ${badgeClasses} ${compact ? "max-sm:static max-sm:size-7 max-sm:shrink-0 max-sm:[&>span]:scale-80" : ""}`}
      >
        <DotMatrixGlyph icon={action.icon} />
      </span>
      <span>{copied ? "Copied email!" : action.label}</span>
    </a>
  );
}
