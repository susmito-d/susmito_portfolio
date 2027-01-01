import { phases, type LogEntry, type Phase } from "@/lib/learning";

// Works out everything about phases from the dates in lib/learning.ts.

const DAY = 86400000;

function dayBefore(iso: string) {
  return new Date(Date.parse(iso + "T00:00:00Z") - DAY).toISOString().slice(0, 10);
}

export type PhaseInfo = Phase & {
  label: string; // "Phase 0"
  name: string; // "Foundation and development environment"
  status: "completed" | "in-progress";
};

export function phaseInfos(): PhaseInfo[] {
  const sorted = [...phases].sort((a, b) => a.start.localeCompare(b.start));
  return sorted.map((p) => {
    const next = sorted.find((q) => q.part === p.part && q.start > p.start);
    const end = p.end ?? (next ? dayBefore(next.start) : undefined);
    const [first, ...rest] = p.title.split(" · ");
    return {
      ...p,
      end,
      label: rest.length ? first : p.title,
      name: rest.length ? rest.join(" · ") : p.title,
      status: end ? "completed" : "in-progress",
    };
  });
}

// Which phase does a date belong to? An explicit `phase` id wins.
export function phaseFor(date: string, infos: PhaseInfo[], explicit?: string): PhaseInfo | undefined {
  if (infos.length === 0) return undefined;
  if (explicit) {
    const hit = infos.find((p) => p.id === explicit);
    if (hit) return hit;
  }
  const covering = infos.filter((p) => p.start <= date && (!p.end || date <= p.end));
  if (covering.length) return covering[covering.length - 1]; // latest start wins when phases overlap
  if (date < infos[0].start) return infos[0];
  return infos[infos.length - 1];
}

export function formatDay(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function monthKey(iso: string) {
  return iso.slice(0, 7);
}

export function monthLabel(key: string) {
  return new Date(key + "-01T00:00:00Z").toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function entryLabel(e: Pick<LogEntry, "date" | "label">) {
  return e.label ?? formatDay(e.date);
}

export function firstSentence(text: string) {
  const m = text.match(/^.*?[.!?](\s|$)/);
  return (m ? m[0] : text).trim();
}
