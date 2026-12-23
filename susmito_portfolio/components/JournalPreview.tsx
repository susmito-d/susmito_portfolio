"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import PostCover from "@/components/PostCover";
import { POST_CATEGORIES, type PostCategory } from "@/lib/posts";

// Shown while there are no articles yet. It uses the same layout as the real journal,
// with clearly marked "coming soon" placeholders and no fake articles.
export default function JournalPreview({ covers }: { covers: Record<string, { light?: string; dark?: string }> }) {
  const [active, setActive] = useState<PostCategory | "All">("All");
  const [query, setQuery] = useState("");

  const filtering = active !== "All" || query.trim() !== "";

  const cats = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POST_CATEGORIES.filter(
      (c) =>
        (active === "All" || c.name === active) &&
        (q === "" || c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q))
    );
  }, [active, query]);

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
              onClick={() => setActive(name)}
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
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search writing"
            aria-label="Search writing"
          />
        </div>
      </div>

      {!filtering && (
        <div className="post-feature" style={{ cursor: "default" }}>
          <PostCover
            cover={covers["Technical"]?.light}
            coverDark={covers["Technical"]?.dark}
            category="Technical"
            number="Coming soon"
            sizes="(min-width: 900px) 620px, 100vw"
          />
          <div className="stack-16">
            <p className="meta">Technical · Coming soon</p>
            <h2 className="post-title">The first article: learning Linux</h2>
            <p className="body-2 measure">
              My first post will be about learning Linux: what I tried, what broke, and what I understood by the end of it.
            </p>
            <p className="meta">Coming soon</p>
          </div>
        </div>
      )}

      {cats.length === 0 ? (
        <p className="body-2">Nothing matches that search. Try another word, or choose All.</p>
      ) : (
        <>
          <p className="meta" style={{ marginBottom: 24 }}>
            What I&apos;ll write about
          </p>
          <div className="post-grid">
            {cats.map((c) => (
              <div key={c.name} className="post-card" style={{ cursor: "default" }}>
                <PostCover cover={covers[c.name]?.light} coverDark={covers[c.name]?.dark} category={c.name} number="Coming soon" />
                <div className="stack-8">
                  <p className="meta">{c.name} · Coming soon</p>
                  <h3 className="post-title">{c.name}</h3>
                  <p className="body-2">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
