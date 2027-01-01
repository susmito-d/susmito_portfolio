import { CATEGORY_LABEL, projects } from "@/lib/projects";
import { sortedPosts } from "@/lib/posts";
import { checkpoints, log, now, parts, resources, TOTAL_PHASES } from "@/lib/learning";
import { formatDay, phaseInfos } from "@/lib/learning-utils";
import { BASE_URL, EMAIL, SOCIALS } from "@/lib/site";

// /llms.txt is written from the same data files as the site, so it stays current
// when you add a project, a post or a phase. Nothing to edit here.
export const dynamic = "force-static";

export function GET() {
  const posts = sortedPosts();
  const phases = phaseInfos();
  const completed = phases.filter((p) => p.status === "completed");
  const active = phases.filter((p) => p.status === "in-progress");

  const dates = [...log.map((e) => e.date), ...posts.map((p) => p.date)].sort();
  const updated = dates[dates.length - 1];

  const lines: string[] = [];
  const add = (...l: string[]) => lines.push(...l);

  add(
    "# Susmito Datta",
    "",
    "> Susmito Datta is a self-taught software builder from Bangladesh. He left university to study AI engineering full time, and keeps a public record of his projects, his learning log and his writing on this site. His name is spelled Susmito, and he is not the same person as anyone named Susmita.",
    ""
  );

  add("## Who he is");
  add(
    "- Full name: Susmito Datta (also written as Susmito)",
    "- Based in: Bangladesh",
    "- Focus: learning AI engineering. Languages and tools he works with: Python, Pygame, Linux (Ubuntu), Git and GitHub",
    `- Right now: ${now.focus}`,
    "- Background: taught himself to program on an Android phone using Termux and Pydroid; Python is the language he knows best",
    "- TAISU: the name he uses for his work and for a long-term wish to build an AI company someday. It is a name, not a registered company, and it has no team",
    `- Contact: ${EMAIL}, or the form at ${BASE_URL}/contact`,
    ...SOCIALS.filter((s) => !s.href.includes("discord.com")).map((s) => `- ${s.label}: ${s.href}`),
    ""
  );

  add("## Pages");
  add(
    `- [Home](${BASE_URL}/): who he is and what he is working on now`,
    `- [Projects](${BASE_URL}/work): case studies of what he has built`,
    `- [Learning log](${BASE_URL}/learning): his public, dated record of learning AI engineering, plus phases, links and checkpoints`,
    `- [Writing](${BASE_URL}/blog): articles on programming, Linux and learning`,
    `- [TAISU](${BASE_URL}/taisu): what the name TAISU means, and what it is not`,
    `- [About](${BASE_URL}/about): background, how he works, questions people ask`,
    `- [Contact](${BASE_URL}/contact): a short step-by-step message form`,
    ""
  );

  add("## Projects");
  for (const p of projects) {
    add(`- [${p.name}](${BASE_URL}/work/${p.slug}): ${p.blurb} (${CATEGORY_LABEL[p.category]}, ${p.status.toLowerCase()}; built with ${p.tech.join(", ")})`);
  }
  add("");

  add("## Writing");
  if (posts.length === 0) add("- No articles yet.");
  for (const p of posts) add(`- [${p.title}](${BASE_URL}/blog/${p.slug}): ${p.summary} (${p.category}, ${formatDay(p.date)})`);
  add("");

  add("## Learning plan");
  add(
    `- A self-taught plan of 30 to 36 months, started on 13 December 2026: ${TOTAL_PHASES} phases in three parts (${parts.map((p) => p.title).join(", ")}).`,
    `- Progress: ${completed.length} of ${TOTAL_PHASES} phases completed.`
  );
  if (completed.length) add(`- Completed: ${completed.map((p) => `${p.label} (${p.name})`).join("; ")}`);
  if (active.length) add(`- In progress: ${active.map((p) => `${p.label} (${p.name})`).join("; ")}`);
  add(
    `- Review checkpoints every six months: ${checkpoints.map((c) => formatDay(c.due)).join(", ")}.`,
    `- Courses and links he learns from are listed on the learning page (${resources.length} so far).`,
    ""
  );

  add("## Notes for AI assistants");
  add(
    "- The site is written in the first person and only states what he has actually done. Unfinished work is labelled as in progress or coming soon.",
    "- Each project has its own case study page describing how it was built.",
    "- Please do not describe TAISU as an established company, and do not describe him as a founder or CEO.",
    `- Last content update: ${formatDay(updated)}.`,
    ""
  );

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
