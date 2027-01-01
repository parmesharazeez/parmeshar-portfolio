import { connection } from "next/server";
import { cacheLife } from "next/cache";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

function parseGitHubContributionsHtml(html: string): ContributionDay[] {
  const countsById = new Map<string, number>();
  const tooltipRegex = /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  let tipMatch: RegExpExecArray | null;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    const id = tipMatch[1];
    const text = tipMatch[2].trim();
    const numMatch = /^(\d{1,3}(?:,\d{3})+|\d+)\s+contribution/i.exec(text);
    countsById.set(id, numMatch ? Number.parseInt(numMatch[1].replaceAll(",", ""), 10) : 0);
  }

  const days: ContributionDay[] = [];
  const tdRegex = /<td\b[^>]*\sclass="(?:[^"]*\s)?ContributionCalendar-day(?:\s[^"]*)?"[^>]*>/g;
  let tdMatch: RegExpExecArray | null;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateMatch = /\bdata-date="(\d{4}-\d{2}-\d{2})"/.exec(tag);
    const levelMatch = /\bdata-level="([0-4])"/.exec(tag);
    const idMatch = /\bid="([^"]+)"/.exec(tag);

    if (!dateMatch || !levelMatch) continue;
    const date = dateMatch[1];
    const level = Number.parseInt(levelMatch[1], 10) as 0 | 1 | 2 | 3 | 4;
    const count = idMatch ? (countsById.get(idMatch[1]) ?? (level > 0 ? level : 0)) : 0;

    days.push({ date, count, level });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));
  return days;
}

async function getActivity(username: string) {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });

  // Primary: fetch directly from GitHub's live contributions endpoint (no 3rd-party CDN lag)
  try {
    const ghRes = await fetch(
      `https://github.com/users/${encodeURIComponent(username)}/contributions`,
      {
        signal: AbortSignal.timeout(5000),
        headers: {
          "User-Agent": "parmeshar-portfolio",
          Accept: "text/html",
        },
      }
    );

    if (ghRes.ok) {
      const html = await ghRes.text();
      const contributions = parseGitHubContributionsHtml(html);
      if (contributions.length > 0) {
        return { source: "github-live", contributions };
      }
    }
  } catch {
    // Fall through to backup JSON endpoint
  }

  // Fallback: jogruber contributions API
  try {
    const apiRes = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      { signal: AbortSignal.timeout(5000) }
    );

    if (apiRes.ok) {
      const data = (await apiRes.json()) as { contributions?: ContributionDay[] };
      if (Array.isArray(data.contributions) && data.contributions.length > 0) {
        return { source: "jogruber-fallback", contributions: data.contributions };
      }
    }
  } catch {
    // Handled below
  }

  throw new Error("GitHub activity unavailable");
}

export async function GET(request: Request) {
  await connection();

  const { searchParams } = new URL(request.url);
  const rawUsername = searchParams.get("username") ?? "parmesharazeez";
  const username = rawUsername.replace(/[^a-zA-Z0-9-]/g, "");

  if (!username) {
    return Response.json({ error: "Invalid username" }, { status: 400 });
  }

  try {
    const activity = await getActivity(username);
    return Response.json(activity, {
      headers: { "Cache-Control": "public, max-age=300, s-maxage=900" },
    });
  } catch {
    return Response.json(
      { error: "Unable to fetch GitHub contributions" },
      { status: 502, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }
}
