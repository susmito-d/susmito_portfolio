import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Accordion from "@/components/Accordion";
import { now } from "@/lib/learning";
import { BASE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Susmito Datta",
  description:
    "Susmito Datta is a self-taught software builder from Bangladesh. He learned to code on an Android phone, left university to study AI engineering full time, and writes about what he learns in public.",
  alternates: { canonical: "/about" },
};

const FAQS = [
  {
    question: "Is TAISU a company?",
    answer:
      "Not yet. TAISU is a name I chose for my work and for a long-term wish to build an AI company someday. It isn't a registered company and there is no team. Right now it is just me, learning and building.",
  },
  {
    question: "Why did you leave university?",
    answer:
      "To study AI engineering full time. I wanted to put all my hours into it, so I follow a structured self-taught plan and log it publicly on the Learning page.",
  },
  {
    question: "Why did you build on a phone?",
    answer:
      "It's what I had, so I learned to work with it instead of waiting. Termux, Pydroid and a lot of patience. I have a laptop now, but the habits stuck.",
  },
];

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${BASE_URL}/about`,
  mainEntity: { "@id": `${BASE_URL}/#person` },
};

export default function AboutPage() {
  return (
    <div className="wrap page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }} />

      <header className="stack-24" style={{ marginBottom: 72 }}>
        <h1 className="h1 rise" style={{ maxWidth: "16ch" }}>
          A self-taught builder
        </h1>
        <p className="lead rise" style={{ ["--i" as string]: 1 }}>
          Here is who I am, what I&apos;m working on, and how I work.
        </p>
      </header>

      <div className="split">
        <aside className="split-aside" aria-label="Quick facts">
          <div className="aside-portrait">
            <Image src="/me.jpg" alt="Susmito Datta" width={560} height={560} />
          </div>
          <dl className="facts">
            <div>
              <dt>Name</dt>
              <dd>Susmito Datta</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>Bangladesh</dd>
            </div>
            <div>
              <dt>Studying</dt>
              <dd>AI engineering, full time</dd>
            </div>
            <div>
              <dt>Works with</dt>
              <dd>Python, Pygame, Linux (Ubuntu), Git and GitHub</dd>
            </div>
            <div>
              <dt>Started on</dt>
              <dd>Android: Termux and Pydroid</dd>
            </div>
            <div>
              <dt>Learning now</dt>
              <dd>{now.focus}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>Bengali, English</dd>
            </div>
          </dl>
        </aside>

        <div className="stack-56" style={{ maxWidth: 680 }}>
          <section className="stack-16">
            <h2 className="h2">Where I started</h2>
            <p className="body-2">
              I&apos;m Susmito Datta, from Bangladesh. I taught myself to program on an Android phone, using Termux and
              Pydroid, because that is what I had. Python is the language I know best, and I&apos;m past the beginner stage
              with it.
            </p>
          </section>

          <section className="stack-16">
            <h2 className="h2">What I&apos;m doing now</h2>
            <p className="body-2">
              I left university so I could study AI engineering full time. In December 2026 I began a self-taught plan
              that runs for roughly three years, starting with Linux (Ubuntu) and the development environment. I write down what
              I learn on the <Link className="link" href="/learning">Learning page</Link>.
            </p>
            <p className="body-2">
              Alongside the plan I work on small projects. The one I&apos;ve spent the most time on is AEON SHIELD, a
              space shooter I built in Python and Pygame.
            </p>
          </section>

          <section className="stack-16">
            <h2 className="h2">How I work</h2>
            <p className="body-2">
              I learn by building: I pick something I don&apos;t know how to do yet and make it until it works. Most of what I&apos;ve built so far
              was built on a phone, so I&apos;ve got good at working around constraints instead of waiting for the right
              setup. I&apos;m still early and still learning, and I&apos;d rather ship something small and real than plan
              something big and never finish it.
            </p>
          </section>

          <section className="stack-16">
            <h2 className="h2">Where I&apos;m headed</h2>
            <p className="body-2">
              I want to become a strong AI engineer. Someday I&apos;d like to build an AI company, and{" "}
              <Link className="link" href="/taisu">TAISU</Link> is the name I&apos;ve kept for that wish.
            </p>
          </section>

          <section className="stack-16">
            <h2 className="h2">Questions people ask</h2>
            <Accordion items={FAQS} />
          </section>
        </div>
      </div>
    </div>
  );
}
