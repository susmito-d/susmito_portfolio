import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronDown } from "lucide-react";
import PostCover from "@/components/PostCover";
import { coverFor } from "@/lib/covers";
import {
  formatDate,
  issueNumber,
  posts,
  readingMinutes,
  slugify,
  sortedPosts,
  type Block,
} from "@/lib/posts";
import { projects } from "@/lib/projects";
import { BASE_URL } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      images: coverFor(post).light ? [coverFor(post).light as string] : undefined,
    },
  };
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "p":
      return <p key={i}>{b.text}</p>;
    case "h2":
      return (
        <h2 key={i} id={slugify(b.text)}>
          {b.text}
        </h2>
      );
    case "h3":
      return <h3 key={i}>{b.text}</h3>;
    case "ul":
      return (
        <ul key={i}>
          {b.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={i}>
          {b.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
      );
    case "quote":
      return <blockquote key={i}>{b.text}</blockquote>;
    case "code":
      return (
        <pre key={i}>
          <code>{b.code}</code>
        </pre>
      );
    case "img":
      return (
        <figure key={i}>
          <Image src={b.src} alt={b.alt} width={1200} height={675} style={{ width: "100%", height: "auto" }} />
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = sortedPosts()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 2);
  const relatedProjects = projects.filter((p) => post.relatedProjects?.includes(p.slug));
  const cover = coverFor(post);
  const headings = post.body.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");
  const showToc = headings.length >= 3;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    url: `${BASE_URL}/blog/${post.slug}`,
    image: coverFor(post).light ? `${BASE_URL}${coverFor(post).light}` : undefined,
    author: { "@id": `${BASE_URL}/#person` },
  };

  return (
    <article className="wrap page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Link href="/blog" className="meta" style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
        <ArrowLeft size={16} strokeWidth={1.5} />
        All writing
      </Link>

      <header className="stack-16" style={{ marginTop: 32, marginBottom: 48, maxWidth: 800 }}>
        <p className="meta">
          {issueNumber(post)} · {post.category} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {readingMinutes(post)} min read
        </p>
        <h1 className="h1">{post.title}</h1>
        {post.subtitle && <p className="serif" style={{ fontSize: "1.5rem", lineHeight: 1.3, color: "var(--text-2)" }}>{post.subtitle}</p>}
        <p className="lead">{post.summary}</p>
      </header>

      {cover.light && (
        <div style={{ maxWidth: 960, marginBottom: 56 }}>
          <PostCover cover={cover.light} coverDark={cover.dark} category={post.category} number={issueNumber(post)} priority sizes="960px" />
        </div>
      )}

      <div className="article-layout">
        {showToc ? (
          <aside className="toc-aside" aria-label="Table of contents">
            <details className="toc-details toc-mobile">
              <summary>
                On this page
                <ChevronDown className="chev" size={18} strokeWidth={1.5} />
              </summary>
              <nav className="toc-list">
                {headings.map((h) => (
                  <a key={h.text} href={`#${slugify(h.text)}`}>
                    {h.text}
                  </a>
                ))}
              </nav>
            </details>
            <div className="toc-desktop">
              <p className="meta" style={{ marginBottom: 12 }}>
                On this page
              </p>
              <nav className="toc-list">
                {headings.map((h) => (
                  <a key={h.text} href={`#${slugify(h.text)}`}>
                    {h.text}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        ) : (
          <div className="toc-aside" />
        )}

        <div>
          <div className="prose">{post.body.map(renderBlock)}</div>

          <div className="stack-56" style={{ marginTop: 72, maxWidth: 660 }}>
            {post.authorNote && (
              <section className="author-note">
                <h2 className="h2" style={{ fontSize: "1.5rem", marginBottom: 12 }}>
                  From me
                </h2>
                <p className="serif" style={{ fontSize: "1.25rem", lineHeight: 1.6, color: "var(--text-2)" }}>
                  {post.authorNote}
                </p>
              </section>
            )}

            {post.learned && post.learned.length > 0 && (
              <section>
                <h2 className="h2" style={{ fontSize: "1.5rem", marginBottom: 12 }}>
                  What I learned
                </h2>
                <ul className="body-2" style={{ listStyle: "disc", paddingLeft: 20, display: "grid", gap: 8 }}>
                  {post.learned.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </section>
            )}

            {post.references && post.references.length > 0 && (
              <section>
                <h2 className="h2" style={{ fontSize: "1.5rem", marginBottom: 12 }}>
                  References
                </h2>
                <ul style={{ display: "grid", gap: 8 }}>
                  {post.references.map((r) => (
                    <li key={r.url}>
                      <a className="link" href={r.url} target="_blank" rel="noopener noreferrer">
                        {r.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {relatedProjects.length > 0 && (
              <section>
                <h2 className="h2" style={{ fontSize: "1.5rem", marginBottom: 12 }}>
                  Related projects
                </h2>
                <ul style={{ display: "grid", gap: 8 }}>
                  {relatedProjects.map((p) => (
                    <li key={p.slug}>
                      <Link className="link" href={`/work/${p.slug}`}>
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section style={{ marginTop: 96, paddingTop: 48, borderTop: "1px solid var(--line)" }}>
          <h2 className="h2" style={{ marginBottom: 32 }}>
            More in {post.category}
          </h2>
          <div className="post-grid">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="post-card">
                <PostCover cover={coverFor(p).light} coverDark={coverFor(p).dark} category={p.category} number={issueNumber(p)} />
                <div className="stack-8">
                  <p className="meta">
                    {formatDate(p.date)} · {readingMinutes(p)} min read
                  </p>
                  <h3 className="post-title">{p.title}</h3>
                  <p className="body-2">{p.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
