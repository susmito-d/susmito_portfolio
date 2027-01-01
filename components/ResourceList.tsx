import { ChevronDown } from "lucide-react";
import { resources, type Resource } from "@/lib/learning";
import { formatDay, phaseFor, phaseInfos, type PhaseInfo } from "@/lib/learning-utils";
import s from "./learning.module.css";

// Links grow over time. The 10 newest stay open; older ones fold under the phase they were added in.
const RECENT = 10;

function Row({ r, infos }: { r: Resource; infos: PhaseInfo[] }) {
  const phase = phaseFor(r.added, infos);
  return (
    <div className={s.resourceRow}>
      <p className="row-label">{r.topic}</p>
      <div className="stack-8">
        <a className="link" href={r.url} target="_blank" rel="noopener noreferrer" style={{ justifySelf: "start" }}>
          {r.title}
        </a>
        <p className="meta">{r.note}</p>
      </div>
      <p className="meta">
        Added {formatDay(r.added)}
        {phase ? ` · ${phase.label}` : ""}
      </p>
    </div>
  );
}

export default function ResourceList() {
  const infos = phaseInfos();
  const all = [...resources].sort((a, b) => b.added.localeCompare(a.added));
  const recent = all.slice(0, RECENT);
  const older = all.slice(RECENT);

  const byPhase = new Map<string, { info?: PhaseInfo; items: Resource[] }>();
  for (const r of older) {
    const info = phaseFor(r.added, infos);
    const key = info?.id ?? "none";
    const g = byPhase.get(key) ?? { info, items: [] };
    g.items.push(r);
    byPhase.set(key, g);
  }

  return (
    <div>
      <div className={s.resourceList}>
        {recent.map((r) => (
          <Row key={r.url} r={r} infos={infos} />
        ))}
      </div>

      {older.length > 0 && (
        <div className={s.foldIntro}>
          <p className="meta" style={{ marginBottom: 8 }}>
            Earlier links
          </p>
          {[...byPhase.values()].map(({ info, items }) => (
            <details className="log-fold" key={info?.id ?? "none"}>
              <summary>
                <span>{info ? `${info.label} · ${info.name}` : "Earlier"}</span>
                <span className="meta">
                  {items.length} {items.length === 1 ? "link" : "links"}
                </span>
                <ChevronDown className="chev" size={18} strokeWidth={1.5} />
              </summary>
              <div className="log-fold-body">
                <div className={s.resourceList}>
                  {items.map((r) => (
                    <Row key={r.url} r={r} infos={infos} />
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
