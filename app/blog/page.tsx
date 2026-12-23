import type { Metadata } from "next";
import JournalPreview from "@/components/JournalPreview";
import PostList from "@/components/PostList";
import { allCategoryCovers, coverFor } from "@/lib/covers";
import { issueNumber, readingMinutes, sortedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "Writing",
  description:
    "Ideas, lessons, experiments and reflections from Susmito's journey as a learner and builder: programming, AI engineering, projects and thinking.",
};

export default function BlogPage() {
  const posts = sortedPosts();
  const items = posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    date: p.date,
    category: p.category,
    summary: p.summary,
    minutes: readingMinutes(p),
    cover: coverFor(p).light,
    coverDark: coverFor(p).dark,
    number: issueNumber(p),
    featured: p.featured,
  }));

  return (
    <div className="wrap page">
      <header className="stack-16" style={{ marginBottom: 56 }}>
        <p className="meta rise">The journal</p>
        <h1 className="h1 rise" style={{ ["--i" as string]: 1 }}>
          Writing
        </h1>
        <p className="lead rise" style={{ ["--i" as string]: 2 }}>
          Ideas, lessons, experiments and reflections from my journey as a learner and builder.
        </p>
      </header>

      {items.length > 0 ? (
        <PostList items={items} />
      ) : (
        <JournalPreview covers={allCategoryCovers()} />
      )}
    </div>
  );
}
