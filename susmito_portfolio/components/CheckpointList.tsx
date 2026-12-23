import Link from "next/link";
import { checkpoints } from "@/lib/learning";
import { posts } from "@/lib/posts";

function monthYear(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function CheckpointList() {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <ol className="timeline" style={{ marginTop: 32 }}>
      {checkpoints.map((c) => {
        const state = c.review ? "reviewed" : today >= c.due ? "due" : "upcoming";
        const label = state === "reviewed" ? "Reviewed" : state === "due" ? "Due" : "Upcoming";
        const post = c.post ? posts.find((p) => p.slug === c.post) : undefined;
        return (
          <li key={c.month} data-state={state}>
            <p className="meta">{monthYear(c.due)}</p>
            <p style={{ marginTop: 4 }}>
              Month {c.month} checkpoint <span className="meta">· {label}</span>
            </p>
            {c.review && (
              <p className="body-2 measure" style={{ marginTop: 8 }}>
                {c.review}
              </p>
            )}
            {post && (
              <p style={{ marginTop: 8 }}>
                <Link className="link" href={`/blog/${post.slug}`}>
                  Read the full review
                </Link>
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}
