import fs from "node:fs";
import path from "node:path";
import type { Post, PostCategory } from "@/lib/posts";

// Server-only. Finds cover images in public/blog at build time.
//
// Order of choice for a post:
//   1. its own `cover` (and, if it exists, the same name with "-dark" before the extension)
//   2. the image for its category:  public/blog/cover-<category>.jpg  (+ cover-<category>-dark.jpg)
//   3. nothing: the typographic cover is shown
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

export function coverFor(post: Pick<Post, "cover" | "category">): Cover {
  if (post.cover) return { light: post.cover, dark: darkOf(post.cover) };
  return categoryCover(post.category);
}

export function allCategoryCovers(): Record<string, Cover> {
  return Object.fromEntries((Object.keys(CATEGORY_FILE) as PostCategory[]).map((c) => [c, categoryCover(c)]));
}
