import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "TAISU",
  description:
    "TAISU is the name Susmito Datta uses for his work and for a long-term wish to build an AI company someday. It is not a registered company.",
  alternates: { canonical: "/taisu" },
};

export default function TaisuPage() {
  return (
    <div className="wrap page">
      <header className="stack-24" style={{ marginBottom: 72 }}>
        <h1 className="h1 rise">TAISU</h1>
        <p className="lead rise" style={{ ["--i" as string]: 1 }}>
          TAISU is a name, not (yet) a company. I chose it for my work and for a long-term wish: building an AI company
          someday.
        </p>
      </header>

      <div className="split">
        <aside className="split-aside">
          <dl className="facts">
            <div>
              <dt>What it is</dt>
              <dd>A name I use for my work</dd>
            </div>
            <div>
              <dt>Registered company</dt>
              <dd>No</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>Just me</dd>
            </div>
            <div>
              <dt>Long-term goal</dt>
              <dd>An AI company, someday</dd>
            </div>
          </dl>
        </aside>

        <div className="stack-56" style={{ maxWidth: 680 }}>
          <section className="stack-16">
            <h2 className="h2">What it is</h2>
            <p className="body-2">
              I picked the name TAISU when I started building things of my own. It isn&apos;t registered as a company, and
              nobody works on it but me. I&apos;m saying that plainly because I&apos;d rather be accurate than impressive.
            </p>
          </section>

          <section className="stack-16">
            <h2 className="h2">Why I keep the name</h2>
            <p className="body-2">
              It matters to me, and I hope to keep it. If I do build a company one day, I&apos;d like it to carry this name.
              I can&apos;t promise it will stay, and if it changes, I&apos;ll update this page.
            </p>
          </section>

          <section className="stack-16">
            <h2 className="h2">What&apos;s next</h2>
            <p className="body-2">
              Learning first. I&apos;m following my AI engineering plan and building small projects along the way. You can
              follow along in the <Link className="link" href="/learning">learning log</Link>, in my{" "}
              <Link className="link" href="/work">projects</Link>, and on{" "}
              <a className="link" href="https://github.com/susmito-d" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
