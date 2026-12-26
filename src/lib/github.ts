export interface Week {
  start: string;
  count: number;
}

export interface Activity {
  total: number;
  weeks: Week[];
}

const USER = 'marwhyte';

/**
 * Reads the public contribution graph from GitHub's profile fragment. The
 * GraphQL API has the same data but needs a token even for public profiles.
 */
export async function getActivity(): Promise<Activity | null> {
  try {
    const res = await fetch(`https://github.com/users/${USER}/contributions`, {
      next: { revalidate: 60 * 60 * 12 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    return parseActivity(await res.text());
  } catch {
    return null;
  }
}

export function parseActivity(html: string): Activity | null {
  const counts = new Map<string, number>();
  const tips =
    /<tool-tip[^>]*\bfor="(contribution-day-component-[\d-]+)"[^>]*>\s*(No|[\d,]+) contribution/g;
  for (const [, id, count] of Array.from(html.matchAll(tips))) {
    counts.set(id, count === 'No' ? 0 : Number(count.replace(/,/g, '')));
  }

  const days: { date: string; count: number }[] = [];
  for (const [cell] of Array.from(html.matchAll(/<td[^>]*data-date=[^>]*>/g))) {
    const date = cell.match(/data-date="([^"]+)"/)?.[1];
    const id = cell.match(/\bid="([^"]+)"/)?.[1];
    if (date && id) days.push({ date, count: counts.get(id) ?? 0 });
  }
  if (days.length < 300 || counts.size === 0) return null;

  days.sort((a, b) => a.date.localeCompare(b.date));
  const weeks: Week[] = [];
  days.forEach((day, i) => {
    if (i % 7 === 0) weeks.push({ start: day.date, count: 0 });
    weeks[weeks.length - 1].count += day.count;
  });
  return { total: days.reduce((sum, d) => sum + d.count, 0), weeks };
}
