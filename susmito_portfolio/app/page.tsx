import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects, CATEGORY_LABEL } from "@/lib/projects";
import { now } from "@/lib/learning";
import { sortedPosts, readingMinutes, formatDate } from "@/lib/posts";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const [featured, ...others] = projects;
  const latest = sortedPosts().slice(0, 3);

  return (
    <>
      <section className="wrap hero">
        <div className="stack-24">
          <p className="status rise" style={{ ["--i" as string]: 0 }}>
            <span className="dot" aria-hidden="true" />
            {now.short}
          </p>
          <h1 className="h1 rise" style={{ ["--i" as string]: 1 }}>
            I build software, and I&apos;m teaching myself to engineer AI.
          </h1>
          <p className="lead rise" style={{ ["--i" as string]: 2 }}>
            I&apos;m Susmito Datta, from Bangladesh. I learned to code on an Android phone, left university to study AI
            engineering full time, and keep a public record here of what I build and what I learn.
          </p>
          <div className="hero-actions rise" style={{ ["--i" as string]: 3 }}>
            <Link href="/work" className="btn btn-primary">
              See my projects
            </Link>
            <Link href="/learning" className="btn btn-secondary">
              Read the learning log
            </Link>
          </div>
        </div>

        <figure className="rise" style={{ ["--i" as string]: 2 }}>
          <div className="portrait">
            <Image
              src="/me.jpg"
              alt="Portrait of Susmito"
              width={1024}
              height={1024}
              priority
              sizes="(min-width: 900px) 440px, 360px"
            />
          </div>
        </figure>
      </section>

      <section className="wrap section" aria-labelledby="now-heading">
        <div className="section-head">
          <h2 className="h2" id="now-heading">
            Right now
          </h2>
        </div>
        <div className="rows">
          <div className="row">
            <p className="row-label">Learning</p>
            <p>{now.focus}</p>
            <Link href="/learning" className="cta-text">
              Learning log
            </Link>
          </div>
          <div className="row">
            <p className="row-label">Building</p>
            <p>AEON SHIELD: fixing the bugs I found after moving it to my laptop</p>
            <Link href="/work/aeon-shield" className="cta-text">
              Case study
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="work-heading">
        <div className="section-head">
          <h2 className="h2" id="work-heading">
            Selected work
          </h2>
          <Link href="/work" className="cta-text">
            All projects
          </Link>
        </div>

        <Link href={`/work/${featured.slug}`} className="feature">
          <div className="feature-media">
            <Image
              src={featured.image}
              alt={`${featured.name} gameplay screenshot`}
              fill
              sizes="(min-width: 900px) 640px, 100vw"
            />
          </div>
          <div className="stack-16">
            <p className="meta">
              {CATEGORY_LABEL[featured.category]} · {featured.status}
              {featured.version ? ` ${featured.version}` : ""}
            </p>
            <h3 className="h3" style={{ fontSize: "2rem" }}>
              {featured.name}
            </h3>
            <p className="body-2">
              A complete space shooter in Python and Pygame: a layered shield-and-hull damage system, power-ups, an alien
              fleet that scales in difficulty, and a full menu and save system. I built it on an Android phone through
              Termux.
            </p>
            <p className="meta">{featured.tech.join(", ")}</p>
            <span className="cta-text">Read the case study</span>
          </div>
        </Link>

        {others.length > 0 && (
          <div className="rows" style={{ marginTop: 48 }}>
            {others.slice(0, 2).map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="project-row">
                <div className="project-thumb">
                  <Image src={p.image} alt="" fill sizes="200px" />
                </div>
                <div className="stack-8">
                  <h3 className="h4 row-title">{p.name}</h3>
                  <p className="body-2">{p.blurb}</p>
                </div>
                <span className="cta-text">Case study</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {latest.length > 0 && (
        <section className="wrap section" aria-labelledby="writing-heading">
          <div className="section-head">
            <h2 className="h2" id="writing-heading">
              Latest writing
            </h2>
            <Link href="/blog" className="cta-text">
              All posts
            </Link>
          </div>
          <div className="rows">
            {latest.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="project-row"
                style={{ gridTemplateColumns: "minmax(0,1fr)" }}
              >
                <div className="stack-8">
                  <p className="meta">
                    {p.category} · {formatDate(p.date)} · {readingMinutes(p)} min read
                  </p>
                  <h3 className="h3 row-title">{p.title}</h3>
                  <p className="body-2 measure">{p.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="wrap section" aria-labelledby="contact-heading">
        <div className="card" style={{ padding: "48px 32px" }}>
          <div className="stack-24" style={{ maxWidth: 640 }}>
            <h2 className="h2" id="contact-heading">
              Open to helping, and to learning
            </h2>
            <p className="lead">
              I&apos;m early in my career and still learning. If there&apos;s something I could help with, a small project
              or research work, I&apos;m happy to do it free of charge, because I&apos;d learn from it. If you&apos;re open to
              offering guidance or mentorship, I&apos;d be very grateful.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-primary">
                Get in touch
              </Link>
              <Link href="/about" className="btn btn-secondary">
                More about me
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
