import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import MediaGallery from "@/components/MediaGallery";
import { CATEGORY_LABEL, projects } from "@/lib/projects";
import { BASE_URL } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — case study`,
    description: `${project.blurb} Case study: the problem, the approach, what was built and the result.`,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.name} — case study`,
      description: project.blurb,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const media = project.media?.length ? project.media : [{ type: "image" as const, src: project.image }];

  const jsonLd = project.schema
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: project.name,
        description: project.blurb,
        applicationCategory: project.schema.applicationCategory,
        operatingSystem: project.schema.operatingSystem,
        url: `${BASE_URL}/work/${project.slug}`,
        image: `${BASE_URL}${project.image}`,
        author: { "@id": `${BASE_URL}/#person` },
      }
    : {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.name,
        description: project.blurb,
        url: `${BASE_URL}/work/${project.slug}`,
        author: { "@id": `${BASE_URL}/#person` },
      };

  const sections: [string, string | undefined][] = [
    ["Where it started", project.background],
    ["The challenge", project.challenge],
    ["How I approached it", project.approach],
    ["What I built", project.whatBuilt],
    ["Result", project.result],
    ["How I used AI", project.aiAssistance],
    ["What I learned", project.learned],
    ["What's next", project.next],
  ];

  return (
    <div className="wrap page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Link href="/work" className="meta" style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
        <ArrowLeft size={16} strokeWidth={1.5} />
        All projects
      </Link>

      <header className="stack-16" style={{ marginTop: 32, marginBottom: 48 }}>
        <p className="meta">
          {CATEGORY_LABEL[project.category]} · {project.status}
          {project.version ? ` ${project.version}` : ""}
        </p>
        <h1 className="h1 rise">{project.name}</h1>
        <p className="lead rise" style={{ ["--i" as string]: 1 }}>
          {project.blurb}
        </p>
      </header>

      <div className="cover">
        <Image src={project.image} alt={`${project.name} screenshot`} fill priority sizes="(min-width: 1000px) 960px, 100vw" />
      </div>

      {media.length > 1 && (
        <div style={{ marginTop: 24 }}>
          <MediaGallery media={media} projectName={project.name} />
        </div>
      )}

      <div className="split" style={{ marginTop: 56 }}>
        <aside className="split-aside" aria-label="Project details">
          <dl className="facts">
            <div>
              <dt>Type</dt>
              <dd>{CATEGORY_LABEL[project.category]}</dd>
            </div>
            <div>
              <dt>My role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                {project.status}
                {project.version ? `, ${project.version}` : ""}
              </dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>{project.tech.join(", ")}</dd>
            </div>
            {(project.github || project.demo) && (
              <div>
                <dt>Links</dt>
                <dd style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  {project.github && (
                    <a className="link" href={project.github} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a className="link" href={project.demo} target="_blank" rel="noopener noreferrer">
                      Live demo
                    </a>
                  )}
                </dd>
              </div>
            )}
          </dl>
        </aside>

        <div className="case">
          {sections
            .filter(([, text]) => !!text)
            .map(([heading, text]) => (
              <section key={heading}>
                <h2 className="h2" style={{ fontSize: "1.75rem" }}>
                  {heading}
                </h2>
                <p>{text}</p>
                {heading === "What I built" && project.features && (
                  <ul className="feature-list">
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
        </div>
      </div>
    </div>
  );
}
