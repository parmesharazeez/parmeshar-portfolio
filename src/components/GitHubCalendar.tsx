"use client";

import { useEffect, useMemo, useState } from "react";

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

const WEEK_COUNT = 32;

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

  return weeks.slice(-WEEK_COUNT);
}

export function GitHubCalendar({ username }: { username: string }) {
  const [days, setDays] = useState<ContributionDay[] | null>(null);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    const fetchContributions = () => {
      fetch(
        `/api/github-contributions?username=${encodeURIComponent(username)}&t=${Date.now()}`,
        { cache: "no-store", signal: controller.signal }
      )
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json() as Promise<ApiResponse>;
        })
        .then((data) => {
          if (!active) return;
          const list = Array.isArray(data.contributions) ? data.contributions : [];
          setDays(list);
          setFailed(false);
        })
        .catch((err: unknown) => {
          if (!active || (err instanceof Error && err.name === "AbortError")) return;
          setFailed(true);
        });
    };

    fetchContributions();

    // Keep live when user returns to the tab after pushing commits
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        fetchContributions();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      active = false;
      controller.abort();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [username]);

  const { weeks, monthLabels, totalRecent } = useMemo(() => {
    if (!days || days.length === 0) {
      const placeholderWeeks: (ContributionDay | null)[][] = Array.from(
        { length: WEEK_COUNT },
        (_, wIdx) =>
          Array.from({ length: 7 }, (_, dIdx) => ({
            date: `placeholder-${wIdx}-${dIdx}`,
            count: 0,
            level: 0 as const,
          }))
      );
      return { weeks: placeholderWeeks, monthLabels: [], totalRecent: 0 };
    }

    const cols = groupIntoSundayWeeks(days);
    const labels: { colIndex: number; label: string }[] = [];
    let lastMonth = "";

    cols.forEach((col, colIndex) => {
      const firstReal = col.find((d) => d !== null);
      if (!firstReal) return;
      const month = new Date(`${firstReal.date}T00:00:00Z`).toLocaleDateString("en-US", {
        month: "short",
        timeZone: "UTC",
      });
      if (month !== lastMonth) {
        labels.push({ colIndex, label: month });
        lastMonth = month;
      }
    });

    const total = cols.reduce(
      (sum, col) => sum + col.reduce((wSum, d) => wSum + (d ? d.count : 0), 0),
      0
    );

    return { weeks: cols, monthLabels: labels, totalRecent: total };
  }, [days]);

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
    <div id="github" className="w-full overflow-x-auto pb-1">
      <div className="min-w-[600px] select-none">
        {/* Month headers */}
        <div className="relative mb-2 ml-8 h-4 text-[11px] text-[#8a7f7f]">
          {monthLabels.map((m) => (
            <span
              key={`${m.label}-${m.colIndex}`}
              className="absolute top-0 leading-none"
              style={{ left: `${(m.colIndex / weeks.length) * 100}%` }}
            >
              {m.label}
            </span>
          ))}
        </div>

        <div className="flex items-start gap-2">
          {/* Day-of-week labels */}
          <div className="grid w-6 shrink-0 grid-rows-7 gap-[5px] text-[10px] leading-[13px] text-[#8a7f7f]">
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
                    return <span key={`empty-${wIdx}-${dIdx}`} className="aspect-square w-full max-w-[13px]" />;
                  }
                  const isReal = !day.date.startsWith("placeholder");
                  return (
                    <span
                      key={day.date}
                      onMouseEnter={() => isReal && setHovered(day)}
                      onMouseLeave={() => setHovered(null)}
                      title={isReal ? `${day.count} contributions on ${day.date}` : undefined}
                      className={`aspect-square w-full max-w-[13px] rounded-full transition-transform duration-150 ${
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
        <div className="mt-3 flex items-center justify-between text-[11px] text-[#8a7f7f]">
          <span>
            {hovered
              ? `${hovered.count} contribution${hovered.count === 1 ? "" : "s"} on ${hovered.date}`
              : days
                ? `${totalRecent} contributions in the last ${WEEK_COUNT} weeks`
                : `Loading @${username} contributions…`}
          </span>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span>Less</span>
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span key={lvl} className={`inline-block size-2.5 rounded-full ${LEVEL_COLORS[lvl]}`} />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
