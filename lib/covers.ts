import fs from "node:fs";
import path from "node:path";
import { issueNumber, posts, type Post, type PostCategory } from "@/lib/posts";

// Server-only. Finds cover images in public/blog at build time.
//
// Order of choice for a post:
//   1. its own `cover` in lib/posts.ts (and, if it exists, the same name with "-dark" before the extension)
//   2. the article's own image, named by its number:  public/blog/article-001-cover.png
//      (No. 001 is the oldest article; add -dark for a dark version: article-001-cover-dark.png)
//   3. the image for its category:  public/blog/cover-<category>.jpg  (+ cover-<category>-dark.jpg)
//   4. nothing: the typographic cover is shown
//
// Category file names:
//   cover-technical, cover-learning-journal, cover-project-stories,
//   cover-research-ideas, cover-personal-reflections   (.jpg, .jpeg, .png or .webp)

const CATEGORY_FILE: Record<PostCategory, string> = {
  Technical: "cover-technical",
  "Learning journal": "cover-learning-journal",
  "Project stories": "cover-project-stories",
  "Research & ideas": "cover-research-ideas",
  "Personal reflections": "cover-personal-reflections",
};

const EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

export type Cover = { light?: string; dark?: string };

function exists(publicPath: string) {
  return fs.existsSync(path.join(process.cwd(), "public", publicPath));
}

function findByBase(base: string): string | undefined {
  for (const ext of EXTENSIONS) {
    const p = `/blog/${base}.${ext}`;
    if (exists(p)) return p;
  }
  return undefined;
}

function darkOf(publicPath: string): string | undefined {
  const dot = publicPath.lastIndexOf(".");
  const candidate = `${publicPath.slice(0, dot)}-dark${publicPath.slice(dot)}`;
  return exists(candidate) ? candidate : undefined;
}

export function categoryCover(category: PostCategory): Cover {
  const base = CATEGORY_FILE[category];
  return { light: findByBase(base), dark: findByBase(`${base}-dark`) };
}

function articleBase(slug: string): string | undefined {
  const post = posts.find((p) => p.slug === slug);
  if (!post) return undefined;
  return `article-${issueNumber(post).replace("No. ", "")}-cover`;
}

export function coverFor(post: Pick<Post, "cover" | "category" | "slug">): Cover {
  if (post.cover) return { light: post.cover, dark: darkOf(post.cover) };
  const base = articleBase(post.slug);
  const own = base ? findByBase(base) : undefined;
  if (own && base) return { light: own, dark: findByBase(`${base}-dark`) };
  return categoryCover(post.category);
}

export function allCategoryCovers(): Record<string, Cover> {
  return Object.fromEntries((Object.keys(CATEGORY_FILE) as PostCategory[]).map((c) => [c, categoryCover(c)]));
}
