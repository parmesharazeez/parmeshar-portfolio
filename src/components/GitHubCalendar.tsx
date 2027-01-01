"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ContributionSnake } from "./ContributionSnake";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ApiResponse {
  contributions?: ContributionDay[];
}

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#1a1515]",
  1: "bg-[#651b20]",
  2: "bg-[#991b1b]",
  3: "bg-[#dc2626]",
  4: "bg-[#f87171]",
};

const narrowQuery = "(max-width: 639px)";

function subscribeToWidth(update: () => void) {
  const query = window.matchMedia(narrowQuery);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

function groupIntoSundayWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) return [];

  const weeks: (ContributionDay | null)[][] = [];
  let currentWeek: (ContributionDay | null)[] = Array(7).fill(null);

  for (const day of days) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (weekday === 0 && currentWeek.some((slot) => slot !== null)) {
      weeks.push(currentWeek);
      currentWeek = Array(7).fill(null);
    }
    currentWeek[weekday] = day;
  }

  if (currentWeek.some((slot) => slot !== null)) {
    weeks.push(currentWeek);
  }

  return weeks;
}

export function GitHubCalendar({ username }: { username: string }) {
  const narrow = useSyncExternalStore(
    subscribeToWidth,
    () => window.matchMedia(narrowQuery).matches,
    () => false
  );
  const weekCount = narrow ? 14 : 32;
  const [playing, setPlaying] = useState(false);
  const playButton = useRef<HTMLButtonElement>(null);
  const [days, setDays] = useState<ContributionDay[] | null>(null);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let controller: AbortController | null = null;

    async function refresh() {
      if (!active || controller || document.visibilityState !== "visible") return;
      const request = new AbortController();
      controller = request;
      try {
        const res = await fetch(
          `/api/github-contributions?username=${encodeURIComponent(username)}`,
          { signal: request.signal, cache: "no-cache" }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as ApiResponse;
        if (!Array.isArray(data.contributions) || data.contributions.length === 0) {
          throw new Error("No contribution dates returned");
        }
        if (!active) return;
        setDays(data.contributions);
        setHovered(null);
        setFailed(false);
      } catch (err: unknown) {
        if (!active || (err instanceof Error && err.name === "AbortError")) return;
        setFailed(true);
      } finally {
        if (controller === request) controller = null;
      }
    }

    void refresh();
    const timer = window.setInterval(refresh, 15 * 60 * 1000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      controller?.abort();
    };
  }, [username]);

  const { weeks, monthLabels, totalRecent } = useMemo(() => {
    if (!days || days.length === 0) {
      const placeholderWeeks: (ContributionDay | null)[][] = Array.from(
        { length: weekCount },
        (_, wIdx) =>
          Array.from({ length: 7 }, (_, dIdx) => ({
            date: `placeholder-${wIdx}-${dIdx}`,
            count: 0,
            level: 0 as const,
          }))
      );
      return { weeks: placeholderWeeks, monthLabels: [], totalRecent: 0 };
    }

    const cols = groupIntoSundayWeeks(days).slice(-weekCount);
    const labels: { colIndex: number; label: string; year: number }[] = [];
    let lastMonth = "";

    cols.forEach((col, colIndex) => {
      // A week can cross New Year's Day before the next Sunday column exists.
      const latest = col.findLast((day) => day !== null);
      if (!latest) return;
      const date = new Date(`${latest.date}T00:00:00Z`);
      const month = date.toLocaleDateString("en-US", {
        month: "short",
        timeZone: "UTC",
      });
      if (month !== lastMonth) {
        // Omit a lone opening week if its label would crowd the next month.
        if (colIndex === 1) labels.pop();
        labels.push({ colIndex, label: month, year: date.getUTCFullYear() });
        lastMonth = month;
      }
    });

    const total = cols.reduce(
      (sum, col) => sum + col.reduce((wSum, d) => wSum + (d ? d.count : 0), 0),
      0
    );

    return { weeks: cols, monthLabels: labels, totalRecent: total };
  }, [days, weekCount]);

  const levels = useMemo(() => weeks.flat().map((day) => day?.level ?? 0), [weeks]);
  const lastDate = days?.reduce((latest, day) => day.date > latest ? day.date : latest, "");
  const through = lastDate
    ? new Date(`${lastDate}T00:00:00Z`).toLocaleDateString("en-US", {
        month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
      })
    : null;

  if (playing) {
    return (
      <ContributionSnake
        key={weekCount}
        levels={levels}
        onExit={() => {
          setPlaying(false);
          requestAnimationFrame(() => playButton.current?.focus({ preventScroll: true }));
        }}
      />
    );
  }

  if (failed && !days) {
    return (
      <div className="glass-soft flex items-center justify-between rounded-xl px-4 py-3 text-xs text-muted-foreground">
        <span>GitHub activity for @{username}</span>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-400 underline-offset-4 hover:underline"
        >
          View profile on GitHub
        </a>
      </div>
    );
  }

  return (
    <div id="github" className="w-full pb-1">
      <div className="select-none">
        {/* Month headers */}
        <div className="relative mb-2 ml-8 h-4 text-[11px] text-muted-foreground">
          {monthLabels.map((m, index) => {
            const newest = index === monthLabels.length - 1;
            return (
              <span
                key={`${m.year}-${m.label}`}
                className="absolute top-0 whitespace-nowrap leading-none"
                style={newest ? { right: 0 } : { left: `${(m.colIndex / weeks.length) * 100}%` }}
              >
                {newest ? `${m.label} ${m.year}` : m.label}
              </span>
            );
          })}
        </div>

        <div className="flex items-start gap-2">
          {/* Day-of-week labels */}
          <div className="grid w-6 shrink-0 self-stretch grid-rows-7 gap-[5px] text-[10px] leading-[13px] text-muted-foreground">
            <span aria-hidden="true" />
            <span>Mon</span>
            <span aria-hidden="true" />
            <span>Wed</span>
            <span aria-hidden="true" />
            <span>Fri</span>
            <span aria-hidden="true" />
          </div>

          {/* Dot grid */}
          <div
            className="grid flex-1 gap-[5px]"
            style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
            role="img"
            aria-label={`GitHub contribution dot calendar for ${username}`}
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-[5px]">
                {week.map((day, dIdx) => {
                  if (!day) {
                    return <span key={`empty-${wIdx}-${dIdx}`} className="h-[13px] w-full max-w-[13px]" />;
                  }
                  const isReal = !day.date.startsWith("placeholder");
                  return (
                    <span
                      key={day.date}
                      onMouseEnter={() => isReal && setHovered(day)}
                      onMouseLeave={() => setHovered(null)}
                      title={isReal ? `${day.count} contributions on ${day.date}` : undefined}
                      className={`h-[13px] w-full max-w-[13px] rounded-full transition-transform duration-150 ${
                        LEVEL_COLORS[day.level]
                      } ${isReal ? "hover:scale-125" : "opacity-60"}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Footer legend + live hover readout */}
        <div className="mt-3 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span>
            {hovered
              ? `${hovered.count} contribution${hovered.count === 1 ? "" : "s"} on ${hovered.date}`
              : days
                ? `${totalRecent} contributions in the last ${weekCount} weeks`
                : `Loading @${username} contributions…`}
          </span>
          <button
            type="button"
            ref={playButton}
            onClick={() => {
              setHovered(null);
              setPlaying(true);
            }}
            className="font-arcade inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/5 px-2.5 text-xs text-red-300 sm:text-sm transition-colors hover:border-red-400 hover:bg-red-500/15 sm:ml-auto sm:mr-3"
          >
            <svg aria-hidden="true" width="9" height="11" viewBox="0 0 9 11" fill="currentColor">
              <path d="M0 0h2v1h2v1h2v2h2v1h1v1H8v1H6v2H4v1H2v1H0z" />
            </svg>
            Play Snake
          </button>
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span>Less</span>
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span key={lvl} className={`inline-block size-2.5 rounded-full ${LEVEL_COLORS[lvl]}`} />
            ))}
            <span>More</span>
          </div>
        </div>
        {through && (
          <p className="mt-1 text-[10px] text-muted-foreground">
            GitHub activity through {through}{failed ? " · refresh unavailable" : " · auto-refreshes every 15 min"}
          </p>
        )}
      </div>
    </div>
  );
}
