import { ChevronDown } from "lucide-react";
import { log, phases, type LogEntry } from "@/lib/learning";

// The newest entries of the current phase stay open. Older ones fold into months, and
// finished phases fold into one line each. Everything is built from the dates in lib/learning.ts.
const RECENT = 10;

function monthLabel(key: string) {
  return new Date(key + "-01T00:00:00Z").toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function Entries({ items }: { items: LogEntry[] }) {
  return (
    <ol className="timeline">
      {items.map((e) => (
        <li key={e.date + e.text}>
          <p className="meta">
            <time dateTime={e.date}>{e.label}</time>
          </p>
          <p style={{ marginTop: 4 }}>{e.text}</p>
        </li>
      ))}
    </ol>
  );
}

function MonthFolds({ items }: { items: LogEntry[] }) {
  const groups = new Map<string, LogEntry[]>();
  for (const e of items) {
    const key = e.date.slice(0, 7);
    groups.set(key, [...(groups.get(key) ?? []), e]);
  }
  return (
    <div className="log-folds">
      {[...groups.entries()].map(([key, entries]) => (
        <details className="log-fold" key={key}>
          <summary>
            <span>{monthLabel(key)}</span>
            <span className="meta">
              {entries.length} {entries.length === 1 ? "entry" : "entries"}
            </span>
            <ChevronDown className="chev" size={18} strokeWidth={1.5} />
          </summary>
          <div className="log-fold-body">
            <Entries items={entries} />
          </div>
        </details>
      ))}
    </div>
  );
}

export default function LearningLog() {
  const ordered = [...phases].sort((a, b) => a.start.localeCompare(b.start));
  const entriesOf = (i: number) => {
    const start = i === 0 ? "0000-00-00" : ordered[i].start;
    const end = ordered[i + 1]?.start ?? "9999-99-99";
    return log.filter((e) => e.date >= start && e.date < end).sort((a, b) => b.date.localeCompare(a.date));
  };

  const currentIndex = ordered.length - 1;
  const current = ordered[currentIndex];
  const currentEntries = entriesOf(currentIndex);
  const recent = currentEntries.slice(0, RECENT);
  const older = currentEntries.slice(RECENT);

  return (
    <div className="stack-32">
      <div className="stack-24">
        {ordered.length > 1 && (
          <div className="stack-8">
            <h3 className="h4">{current.title}</h3>
            <p className="status">
              <span className="dot" aria-hidden="true" />
              In progress
            </p>
          </div>
        )}
        <Entries items={recent} />
        {older.length > 0 && (
          <div className="stack-16">
            <p className="meta">Earlier in this phase</p>
            <MonthFolds items={older} />
          </div>
        )}
      </div>

      {ordered
        .slice(0, currentIndex)
        .reverse()
        .map((phase, k) => {
          const i = currentIndex - 1 - k;
          const items = entriesOf(i);
          return (
            <details className="log-fold log-phase" key={phase.id}>
              <summary>
                <span className="stack-8" style={{ display: "block" }}>
                  <span className="h4" style={{ display: "block" }}>{phase.title}</span>
                  {phase.summary && <span className="body-2" style={{ display: "block", fontWeight: 400 }}>{phase.summary}</span>}
                </span>
                <span className="meta">
                  Completed · {items.length} {items.length === 1 ? "entry" : "entries"}
                </span>
                <ChevronDown className="chev" size={18} strokeWidth={1.5} />
              </summary>
              <div className="log-fold-body">
                <MonthFolds items={items} />
              </div>
            </details>
          );
        })}
    </div>
  );
}
