import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, projects } from "@/lib/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Projects",
  description:
    "Software Susmito has built, with a case study for each: the problem, the approach and the result. Starting with AEON SHIELD, a Pygame space shooter.",
};

export default function WorkPage() {
  return (
    <div className="wrap page">
      <header className="stack-24" style={{ marginBottom: 72 }}>
        <h1 className="h1 rise">Projects</h1>
        <p className="lead rise" style={{ ["--i" as string]: 1 }}>
          Each project has a short case study: the problem, how I approached it, and what happened.
        </p>
      </header>

      <div>
        {CATEGORIES.map((cat) => {
          const items = projects.filter((p) => p.category === cat.id);
          return (
            <section key={cat.id} aria-labelledby={`cat-${cat.id}`} style={{ marginTop: 64 }}>
              <div className="stack-8" style={{ marginBottom: 24 }}>
                <h2 className="h2" id={`cat-${cat.id}`}>
                  {cat.title}
                </h2>
                <p className="body-2 measure">{cat.description}</p>
              </div>

              {items.length === 0 ? (
                <p className="group-empty">{cat.empty}</p>
              ) : (
                <div className="rows">
                  {items.map((p) => (
                    <Link key={p.slug} href={`/work/${p.slug}`} className="project-row">
                      <div className="project-thumb">
                        <Image src={p.image} alt="" fill sizes="200px" />
                      </div>
                      <div className="stack-8">
                        <h3 className="h3 row-title">{p.name}</h3>
                        <p className="body-2">{p.blurb}</p>
                        <p className="meta">
                          {p.status}
                          {p.version ? ` ${p.version}` : ""} · {p.tech.join(", ")}
                        </p>
                      </div>
                      <span className="cta-text">Case study</span>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
