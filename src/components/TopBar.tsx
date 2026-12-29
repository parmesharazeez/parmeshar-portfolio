"use client";

import { useSyncExternalStore } from "react";
import type { NavItem } from "@/data/portfolio";

interface TopBarProps {
  navItems: NavItem[];
  subtitle: string;
  statusAriaLabel: string;
}

const emptySubscribe = () => () => {};

function getFormattedToday(): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
  }).format(new Date());
}

export function TopBar({ navItems, subtitle, statusAriaLabel }: TopBarProps) {
  const dateLabel = useSyncExternalStore(
    emptySubscribe,
    getFormattedToday,
    () => "\u00A0"
  );

  return (
    <header className="flex w-full max-w-[1392px] flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
      <div className="flex flex-col items-start justify-center">
        <div className="font-gothic flex items-center gap-3.5 text-base leading-5 text-muted-foreground">
          <span>{dateLabel}</span>
          <span
            role="status"
            aria-label={statusAriaLabel}
            title={statusAriaLabel}
            className="status-dot inline-block size-2 rounded-[2px] bg-[#ff6b6b]"
          />
        </div>
        <p className="font-gothic text-[2rem] leading-[2.4rem] tracking-tight text-foreground sm:text-[2.5rem] sm:leading-[3rem]">
          {subtitle}
        </p>
      </div>

      {navItems.length > 0 && (
        <nav aria-label="Primary navigation" className="w-full sm:w-auto">
          <ul className="flex flex-wrap items-center justify-between gap-x-1 gap-y-1 sm:justify-end sm:gap-x-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="font-gothic inline-flex min-h-11 items-center text-sm text-foreground/80 transition-colors duration-200 hover:text-foreground sm:text-base"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
