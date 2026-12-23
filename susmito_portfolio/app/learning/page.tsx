import type { Metadata } from "next";
import LearningLog from "@/components/LearningLog";
import CheckpointList from "@/components/CheckpointList";
import { books, exercises, now, resources } from "@/lib/learning";

// Rebuilt at most once a day so a checkpoint turns to "Due" on its date
export const revalidate = 86400;

export const metadata: Metadata = {
  alternates: { canonical: "/learning" },
  title: "Learning log",
  description:
    "A public record of how Susmito is teaching himself AI engineering: what he is studying now, what he has finished, and the checkpoints ahead.",
};

export default function LearningPage() {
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
            Started 13 December 2026. Current focus: {now.focus}.
          </p>
        </div>
      </section>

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
          </div>
          <div className="stack-24" style={{ maxWidth: 640 }}>
            <p className="body-2">
              The plan has three parts. The <strong style={{ color: "var(--text)", fontWeight: 500 }}>Core Track</strong>{" "}
              is what AI engineering rests on. <strong style={{ color: "var(--text)", fontWeight: 500 }}>Supporting skills</strong>,
              such as data structures and algorithms, are introduced gradually alongside it.{" "}
              <strong style={{ color: "var(--text)", fontWeight: 500 }}>Advanced specialization</strong> comes last. Rust, C and
              C++ and CUDA are for that later stage, not for now.
            </p>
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
        <div className="rows">
          {resources.map((r) => (
            <div className="row" key={r.url}>
              <p className="row-label">{r.topic}</p>
              <a className="link" href={r.url} target="_blank" rel="noopener noreferrer" style={{ justifySelf: "start" }}>
                {r.title}
              </a>
              <p className="meta">{r.note}</p>
            </div>
          ))}
        </div>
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
