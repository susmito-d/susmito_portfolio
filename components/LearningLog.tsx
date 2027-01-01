import { ChevronDown } from "lucide-react";
import { log, type LogEntry } from "@/lib/learning";
import {
  entryLabel,
  formatDay,
  monthKey,
  monthLabel,
  phaseFor,
  phaseInfos,
  type PhaseInfo,
} from "@/lib/learning-utils";
import s from "./learning.module.css";

// One log for everything. The newest entries stay open, older ones fold into months.
// Each entry carries the phase it belongs to, worked out from its date.
const RECENT = 10;

export function RevisitChip({ entry }: { entry: LogEntry }) {
  if (!entry.revisit) return null;
  if (entry.revisited) {
    return <span className={`${s.chip} ${s.chipDone}`}>Revisited {formatDay(entry.revisited)}</span>;
  }
  return entry.revisit === "again" ? (
    <span className={`${s.chip} ${s.chipAgain}`}>Needs more learning</span>
  ) : (
    <span className={s.chip}>Understood a little</span>
  );
}

function Entries({ items, infos }: { items: LogEntry[]; infos: PhaseInfo[] }) {
  return (
    <ol className="timeline">
      {items.map((e, i) => {
        const phase = phaseFor(e.date, infos, e.phase);
        return (
          <li key={e.date + i + e.text.slice(0, 12)}>
            <div className={s.entryMeta}>
              <p className="meta">
                <time dateTime={e.date}>{entryLabel(e)}</time>
                {phase ? ` · ${phase.label}` : ""}
              </p>
              <RevisitChip entry={e} />
            </div>
            <p style={{ marginTop: 4 }}>{e.text}</p>
          </li>
        );
      })}
    </ol>
  );
}

export default function LearningLog() {
  const infos = phaseInfos();
  const all = [...log].sort((a, b) => b.date.localeCompare(a.date));
  const recent = all.slice(0, RECENT);
  const older = all.slice(RECENT);

  const groups = new Map<string, LogEntry[]>();
  for (const e of older) {
    const k = monthKey(e.date);
    groups.set(k, [...(groups.get(k) ?? []), e]);
  }

  return (
    <div className="stack-24">
      <Entries items={recent} infos={infos} />
      {older.length > 0 && (
        <div className="stack-16">
          <p className="meta">Earlier entries</p>
          <div>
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
                  <Entries items={entries} infos={infos} />
                </div>
              </details>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
