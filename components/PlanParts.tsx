import { parts, TOTAL_PHASES } from "@/lib/learning";
import { formatDay, phaseInfos } from "@/lib/learning-utils";
import s from "./learning.module.css";

// The three parts of the plan, each with its phases. A part is "not started" until it has a phase.
export function PhaseProgress() {
  const completed = phaseInfos().filter((p) => p.status === "completed").length;
  return (
    <p className={`meta ${s.progress}`}>
      {completed} of {TOTAL_PHASES} phases completed
    </p>
  );
}

export default function PlanParts() {
  const infos = phaseInfos();
  return (
    <div>
      {parts.map((part) => {
        const mine = infos.filter((p) => p.part === part.id);
        return (
          <section className={s.part} key={part.id} aria-label={part.title}>
            <div className="stack-8">
              <h3 className="h4">{part.title}</h3>
              <p className="body-2" style={{ fontSize: "0.9375rem" }}>
                {part.blurb}
              </p>
            </div>
            {mine.length === 0 ? (
              <p className={s.empty}>Not started yet. It begins when its first phase is added.</p>
            ) : (
              <ol className={s.phaseList}>
                {mine.map((p) => (
                  <li key={p.id} className="stack-8">
                    <div className={s.phaseHead}>
                      <p className="h4">
                        {p.label}
                        {p.name !== p.label ? <span style={{ fontWeight: 400 }}> · {p.name}</span> : null}
                      </p>
                      {p.status === "in-progress" ? (
                        <span className="status" style={{ fontSize: "0.875rem" }}>
                          <span className="dot" aria-hidden="true" />
                          In progress
                        </span>
                      ) : (
                        <span className={`${s.chip} ${s.chipDone}`}>Completed</span>
                      )}
                    </div>
                    <p className="meta">
                      {formatDay(p.start)} to {p.end ? formatDay(p.end) : "now"}
                    </p>
                    {p.status === "completed" && p.summary && <p className="body-2">{p.summary}</p>}
                  </li>
                ))}
              </ol>
            )}
          </section>
        );
      })}
    </div>
  );
}
