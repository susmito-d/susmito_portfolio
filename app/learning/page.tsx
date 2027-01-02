import type { Metadata } from "next";
import LearningLog from "@/components/LearningLog";
import CheckpointList from "@/components/CheckpointList";
import PlanParts, { PhaseProgress } from "@/components/PlanParts";
import ResourceList from "@/components/ResourceList";
import RevisitList from "@/components/RevisitList";
import { books, exercises, now } from "@/lib/learning";
import { phaseInfos } from "@/lib/learning-utils";

// Rebuilt at most once a day so a checkpoint turns to "Due" on its date
export const revalidate = 86400;

export const metadata: Metadata = {
  alternates: { canonical: "/learning" },
  title: "Learning log",
  description:
    "A public record of how Susmito is teaching himself AI engineering: what he is studying now, what he has finished, and the checkpoints ahead.",
};

export default function LearningPage() {
  const active = phaseInfos().filter((p) => p.status === "in-progress");
  const current = active.find((p) => p.part === "core") ?? active[0];
  const started =
    current &&
    new Date(current.start + "T00:00:00Z").toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });

  return (
    <div className="wrap page">
      <header className="stack-24" style={{ marginBottom: 72 }}>
        <h1 className="h1 rise">Learning log</h1>
        <p className="lead rise" style={{ ["--i" as string]: 1 }}>
          I&apos;m teaching myself AI engineering. This page is the public record. I add something here only after I&apos;ve
          actually done it, so nothing on it is ahead of where I really am.
        </p>
      </header>

      <section aria-labelledby="now-h">
        <h2 className="h2" id="now-h" style={{ marginBottom: 24 }}>
          Where I am now
        </h2>
        <div className="card stack-16">
          <p className="status">
            <span className="dot" aria-hidden="true" />
            In progress
          </p>
          <p className="serif" style={{ fontSize: "1.75rem", lineHeight: 1.2 }}>
            {now.phase}
          </p>
          <p className="body-2">
            {started ? `Started ${started}. ` : ""}Current focus: {now.focus.replace(/\.$/, "")}.
          </p>
        </div>
      </section>

      <RevisitList />

      <section className="section" aria-labelledby="log-h">
        <h2 className="h2" id="log-h" style={{ marginBottom: 32 }}>
          Log
        </h2>
        <LearningLog />
      </section>

      {exercises.length > 0 && (
        <section className="section" aria-labelledby="ex-h">
          <h2 className="h2" id="ex-h" style={{ marginBottom: 24 }}>
            Practice
          </h2>
          <div className="rows">
            {exercises.map((x) => (
              <div className="row" key={x.title} style={{ gridTemplateColumns: "minmax(0,1fr)" }}>
                <p className="h4">{x.title}</p>
                <p className="body-2">{x.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="plan-h">
        <div className="split">
          <div className="stack-16">
            <h2 className="h2" id="plan-h">
              The plan
            </h2>
            <p className="body-2">
              A relaxed schedule of 30 to 36 months: four to five focused hours a day, five days a week, and one full day
              of rest.
            </p>
            <PhaseProgress />
          </div>
          <div className="stack-24" style={{ maxWidth: 640 }}>
            <PlanParts />
            <p className="body-2">
              I review progress every six months, and I&apos;ll post what each review found here.
            </p>

            <CheckpointList />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="res-h">
        <h2 className="h2" id="res-h" style={{ marginBottom: 24 }}>
          Courses and links
        </h2>
        <ResourceList />
      </section>

      <section className="section" aria-labelledby="books-h">
        <h2 className="h2" id="books-h" style={{ marginBottom: 24 }}>
          On my shelf
        </h2>
        <div className="rows">
          {books.map((b) => (
            <div className="row" key={b.title} style={{ gridTemplateColumns: "minmax(0,1fr) auto" }}>
              <p>{b.title}</p>
              <p className="meta">{b.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
