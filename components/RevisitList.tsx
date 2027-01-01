import { log } from "@/lib/learning";
import { firstSentence, formatDay, phaseFor, phaseInfos } from "@/lib/learning-utils";
import s from "./learning.module.css";

// Log entries I marked as "understood a little" or "needs more learning" and have not been back to yet.
export default function RevisitList() {
  const infos = phaseInfos();
  const items = log
    .filter((e) => e.revisit && !e.revisited)
    .sort((a, b) => b.date.localeCompare(a.date));
  if (items.length === 0) return null;

  return (
    <section className="section" aria-labelledby="revisit-h">
      <div className="stack-8" style={{ marginBottom: 24 }}>
        <h2 className="h2" id="revisit-h">
          To revisit
        </h2>
        <p className="body-2 measure">
          Things I only half understand, or need to learn better. They leave this list when I have been back to them.
        </p>
      </div>
      <div style={{ borderTop: "1px solid var(--line)" }}>
        {items.map((e, i) => {
          const phase = phaseFor(e.date, infos, e.phase);
          return (
            <div className={s.revisitRow} key={e.date + i}>
              <p>{e.revisitTopic ?? firstSentence(e.text)}</p>
              {e.revisit === "again" ? (
                <span className={`${s.chip} ${s.chipAgain}`}>Needs more learning</span>
              ) : (
                <span className={s.chip}>Understood a little</span>
              )}
              <p className="meta">
                {formatDay(e.date)}
                {phase ? ` · ${phase.label}` : ""}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
