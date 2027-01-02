"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import PostCover from "@/components/PostCover";
import { POST_CATEGORIES, formatDate, type PostCategory } from "@/lib/posts";

export type PostListItem = {
  slug: string;
  title: string;
  date: string;
  category: PostCategory;
  summary: string;
  minutes: number;
  cover?: string;
  coverDark?: string;
  number: string;
  featured?: boolean;
};

const PAGE_SIZE = 6;

function Meta({ p }: { p: PostListItem }) {
  return (
    <p className="meta">
      {p.number} · {p.category} · {formatDate(p.date)} · {p.minutes} min read
    </p>
  );
}

export default function PostList({ items }: { items: PostListItem[] }) {
  const [active, setActive] = useState<PostCategory | "All">("All");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtering = active !== "All" || query.trim() !== "";

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        (active === "All" || i.category === active) &&
        (q === "" || i.title.toLowerCase().includes(q) || i.summary.toLowerCase().includes(q))
    );
  }, [items, active, query]);

  // The featured article only appears in the unfiltered view, so it is never shown twice.
  const featured = !filtering ? items.find((i) => i.featured) ?? items[0] : undefined;
  const rest = featured ? results.filter((i) => i.slug !== featured.slug) : results;

  return (
    <div>
      <div className="journal-controls">
        <div className="filters" role="group" aria-label="Filter by category">
          {(["All", ...POST_CATEGORIES.map((c) => c.name)] as const).map((name) => (
            <button
              key={name}
              type="button"
              className="filter-btn"
              aria-pressed={active === name}
              onClick={() => {
                setActive(name);
                setVisible(PAGE_SIZE);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="search">
          <Search size={18} strokeWidth={1.5} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(PAGE_SIZE);
            }}
            placeholder="Search writing"
            aria-label="Search writing"
          />
        </div>
      </div>

      {featured && (
        <Link href={`/blog/${featured.slug}`} className="post-feature">
          <PostCover
            cover={featured.cover}
            coverDark={featured.coverDark}
            category={featured.category}
            number={featured.number}
            priority
            sizes="(min-width: 900px) 620px, 100vw"
          />
          <div className="stack-16">
            <Meta p={featured} />
            <h2 className="post-title">{featured.title}</h2>
            <p className="body-2 measure">{featured.summary}</p>
            <span className="cta-text">Read article</span>
          </div>
        </Link>
      )}

      {results.length === 0 ? (
        <p className="body-2">No posts match that search. Try another word, or choose All.</p>
      ) : (
        <>
          <div className="post-grid">
            {/* Every post stays in the HTML for search engines; later ones are hidden until "Load more" */}
            {rest.map((p, i) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="post-card" hidden={i >= visible}>
                <PostCover cover={p.cover} coverDark={p.coverDark} category={p.category} number={p.number} />
                <div className="stack-8">
                  <Meta p={p} />
                  <h3 className="post-title">{p.title}</h3>
                  <p className="body-2">{p.summary}</p>
                </div>
                <span className="cta-text">Read article</span>
              </Link>
            ))}
          </div>

          {rest.length > visible && (
            <div className="load-more">
              <button type="button" className="btn btn-secondary" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                Load more ({rest.length - visible})
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
