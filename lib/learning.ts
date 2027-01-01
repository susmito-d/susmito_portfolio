// Everything on the Learning page and the "now" lines across the site.
// Rule for this file: only add what has actually happened.

export const now = {
  phase: "Phase 1 · Python Programming.",
  focus: "Python Fundamentals.",
  // Short version used in the Home hero
  short: "Phase 1 · Python Fundamentals.",
};

// The plan has three parts. A part only shows activity once it has a phase.
export type PartId = "core" | "supporting" | "advanced";
export type Part = { id: PartId; title: string; blurb: string };
export const parts: Part[] = [
  { id: "core", title: "Core Track", blurb: "What AI engineering rests on." },
  {
    id: "supporting",
    title: "Supporting skills",
    blurb: "Such as data structures and algorithms, introduced gradually alongside the core.",
  },
  {
    id: "advanced",
    title: "Advanced specialization",
    blurb: "Comes last. Rust, C and C++, and CUDA belong to this stage, not to now.",
  },
];

// How many phases the whole plan has.
export const TOTAL_PHASES = 19;

// To start a new phase, add an object here (newest last) with its part and start date.
// - A phase is completed when a later phase starts in the SAME part, or when you set `end`.
//   Phases in different parts can run side by side.
// - Log entries and links join a phase by their date. Nothing else to write.
// - `summary` is an optional one-line "what I finished", shown when the phase is completed.
export type Phase = { id: string; title: string; part: PartId; start: string; end?: string; summary?: string };
export const phases: Phase[] = [
  {
    id: "phase-0",
    title: "Phase 0 · Setup & Engineering Mindset",
    part: "core",
    start: "2026-12-13",
    end: "2026-12-28",
    summary: "Completed Phase 0, building a foundation in Linux, Git & GitHub, networking, SSH, terminal configuration, Python tools (uv and Ruff), and Docker. Set up my development environment and portfolio. Some areas, including systemd, SSH, open-source contributions, and Docker Compose, still need more hands-on practice.",
  },
  // When Phase 1 starts, remove the two slashes in front of each line and fill in the title and part.
  // Phase 0 then becomes "Completed" by itself if Phase 1 is also in the Core Track.
  // If Phase 1 is in another part, give Phase 0 an `end` date instead, for example end: "2026-12-27".
  {
    id: "phase-1",
    title: "Phase 1 · Python Programming",
    part: "core", 
    start: "2026-12-29",
  },
];

// A pointer you can put on a log entry.
//   "partial": I understood this only a little.
//   "again":   I need to learn this better.
// Add `revisitTopic` (a short name for the "To revisit" list). When you have been back to it,
// add `revisited: "YYYY-MM-DD"` and it leaves the list.
export type Revisit = "partial" | "again";

// `phase` is optional: use it only if two phases overlap and you want to choose which one.
// `label` is optional: the date text is made from `date` when you leave it out.
export type LogEntry = {
  date: string;
  label?: string;
  text: string;
  phase?: string;
  revisit?: Revisit;
  revisitTopic?: string;
  revisited?: string;
};

// Newest first.
export const log: LogEntry[] = [
  {
    date: "2027-01-01",
    label: "1 Jan 2027",
    text: "Updated my portfolio with new features, chores, and learning logs.",
  },
  {
    date: "2026-12-31",
    label: "31 Dec 2026",
    text: "No learning. Took a rest day.",
  },
  {
    date: "2026-12-30",
    label: "30 Dec 2026",
    text: "No learning. Took a rest day.",
  },
  {
    date: "2026-12-29",
    label: "29 Dec 2026",
    text: "Phase 1 started: Python programming. Started learning Python from the official documentation. Studied numbers, strings, lists, basic programming, control flow, loops, and functions. Practiced examples and explored the documentation structure",
  },
  {
    date: "2026-12-28",
    label: "28 Dec 2026",
    text: "Docker basics completed. Phase 0 completed.",
  },
  {
    date: "2026-12-27",
    label: "27 Dec 2026",
    text: "Docker: Explored Docker workflows, Docker Compose, Dockerfiles, and basic YAML. Practiced building and running a Python container, troubleshooting Docker DNS, and debugging application errors. Need more practice with Compose and YAML to understand them better.",
    revisit: "again",
    revisitTopic: "Docker Compose and YAML",
  },
  {
    date: "2026-12-26",
    label: "26 Dec 2026",
    text: "Docker Basics: Learned about Docker, containers, Docker vs. VMs, installed Docker in WSL, explored essential Docker commands, and practiced debugging containers.",
  },
  {
    date: "2026-12-25",
    label: "25 Dec 2026",
    text: "Rest & Docker: Took a rest day and started exploring Docker basics in preparation for beginning a beginner-level course.",
  },
  {
    date: "2026-12-24",
    label: "24 Dec 2026",
    text: "Ruff: Explored Ruff, an all-in-one Python tool for linting, formatting and keeping a consistent coding style through custom configuration.",
  },
  {
    date: "2026-12-24",
    label: "24 Dec 2026",
    text: "uv Basics: Learned the basics of uv and explored its official documentation.",
  },
  {
    date: "2026-12-23",
    label: "23 Dec 2026",
    text: "Git & GitHub Completed: Finished the course, covering Git rebase, pushing code to GitHub, pull requests and open-source workflows. Hands-on open-source contributions still need practice.",
    revisit: "again",
    revisitTopic: "Open-source contributions",
  },
  {
    date: "2026-12-22",
    label: "22 Dec 2026",
    text: "Git Branching & Advanced Basics: Learned branches, HEAD, merging, merge conflicts, git diff, stashing work in progress, switching and restoring commits, and understanding HEAD movement.",
  },
  {
    date: "2026-12-21",
    label: "21 Dec 2026",
    text: "Git & GitHub Basics: Started learning Git and GitHub. Covered git init, hidden .git directory, commits, logs, Git's internal workflow, and configuration.",
  },
  {
    date: "2026-12-20",
    label: "20 Dec 2026",
    text: "Rest & Setup: Took a rest day and set up my own OpenSSH server, then hardened its security.",
  },
  {
    date: "2026-12-19",
    label: "19 Dec 2026",
    text: "Finished the Linux course.",
  },
  {
    date: "2026-12-19",
    label: "19 Dec 2026",
    text: "Terminal setup: dotfiles, .bashrc and Starship.",
  },
  {
    date: "2026-12-19",
    label: "19 Dec 2026",
    text: "Learned tmux.",
  },
  {
    date: "2026-12-19",
    label: "19 Dec 2026",
    text: "Networking, SSH and tmux. I understand networking a little. SSH confused me, because I'm on WSL and couldn't run an SSH server. Later I learned about the OpenSSH server, which is how I can practise networking and SSH.",
    revisit: "partial",
    revisitTopic: "Networking",
  },
  {
    date: "2026-12-19",
    label: "19 Dec 2026",
    text: "Processes and systemd. I understand processes well. I need more work on systemd.",
    revisit: "again",
    revisitTopic: "systemd",
  },
    {
    date: "2026-12-18",
    label: "18 Dec 2026",
    text: "Standard input/output (I/O) and pipes in Linux, and how to chain commands together.",
  },
  {
    date: "2026-12-17",
    label: "17 Dec 2026",
    text: "Linux users, groups and permissions. I also finished building this portfolio.",
  },
  {
    date: "2026-12-16",
    label: "16 Dec 2026",
    text: "Vi and Vim in Linux. Also kept working on redesigning this portfolio website.",
  },
  {
    date: "2026-12-15",
    label: "15 Dec 2026",
    text: "The file system, and viewing and manipulating files. Also kept working on redesigning this portfolio website.",
  },
  {
    date: "2026-12-14",
    label: "14 Dec 2026",
    text: "Started Linux. The introduction, WSL setup, first commands and downloading software.",
  },
  {
    date: "2026-12-13",
    label: "13 Dec 2026",
    text: "Started Phase 0 of the plan: foundation and development environment.",
  },
];

// Checkpoints: a review every six months, counted from the start date, 13 December 2026.
// `due` is the day the review is planned for. Move it if you get ahead or fall behind.
// After a review, add `review` (4 or 5 lines: what I learned, where I'm behind, what's next).
// For a longer write-up, publish a post and put its slug in `post`.
// The page shows: Upcoming (before `due`), Due (after `due`, no review yet), Reviewed (has `review`).
export type Checkpoint = { month: number; due: string; review?: string; post?: string };
export const checkpoints: Checkpoint[] = [
  { month: 6, due: "2027-06-13" },
  { month: 12, due: "2027-12-13" },
  { month: 18, due: "2028-06-13" },
  { month: 24, due: "2028-12-13" },
  { month: 30, due: "2029-06-13" },
  { month: 36, due: "2029-12-13" },
];

// Courses and links I learn from. Always give a link a name; a bare URL looks bad on the page.
// `added` is the date you started using the link. Its phase is worked out from that date.
// Always give a link a name (`title`); a bare URL looks bad on the page.
export type Resource = { topic: string; title: string; note: string; url: string; added: string };
export const resources: Resource[] = [
  { topic: "Linux", title: "Learn Linux on the Command Line (Full 8-Hour Hands-On Course)", note: "The course I followed", url: "https://youtu.be/t8ImptcC0zk", added: "2026-12-14" },
  { topic: "Linux", title: "Linux Command Line Cheat Sheet", note: "The cheat sheet I learned from", url: "https://linuxcommandlinesheet.netlify.app/", added: "2026-12-14" },
  { topic: "Git", title: "Learn Git – Full Course for Beginners", note: "The course I followed", url: "https://youtu.be/zTjRZNkhiEU", added: "2026-12-21" },
  { topic: "Git", title: "Git Official Documentation", note: "The documentation I learned from", url: "https://git-scm.com/docs", added: "2026-12-21" },
  { topic: "uv", title: "Python Tutorial: UV - A Faster, All-in-One Package Manager to Replace Pip and Venv", note: "The course I followed", url: "https://youtu.be/AMdG7IjgSPM", added: "2026-12-24" },
  { topic: "uv", title: "uv Official Documentation", note: "The documentation I learned from", url: "https://docs.astral.sh/uv/", added: "2026-12-24" },
  { topic: "Ruff", title: "Python Tutorial: Ruff - A Fast Linter & Formatter to Replace Multiple Tools and Improve Code Quality", note: "The course I followed", url: "https://youtu.be/828S-DMQog8", added: "2026-12-24" },
  { topic: "Ruff", title: "Ruff Official Documentation", note: "The documentation I learned from", url: "https://beta.ruff.rs/docs/", added: "2026-12-24" },
  { topic: "Docker", title: "Docker Tutorial for Beginners [FULL COURSE in 3 Hours]", note: "The course I followed", url: "https://youtu.be/3c-iBn73dDE", added: "2026-12-26" },
  { topic: "Docker", title: "Docker Tutorial For Beginners - How To Containerize Python Applications", note: "The course I followed", url: "https://youtu.be/bi0cKgmRuiA", added: "2026-12-27" },
];

export const books = [
  { title: "Fluent Python, 2nd edition", note: "Luciano Ramalho" },
  { title: "Mathematics for Machine Learning", note: "Deisenroth, Faisal and Ong" },
  { title: "Hands-On Machine Learning with Scikit-Learn and PyTorch", note: "Aurélien Géron" },
  { title: "Build a Large Language Model (From Scratch)", note: "Sebastian Raschka" },
  { title: "Designing Machine Learning Systems", note: "Chip Huyen" },
  { title: "Designing Data-Intensive Applications, 2nd edition", note: "Martin Kleppmann and Chris Riccomini" },
];

// Optional: fill in as you go. The section appears when there is something in it.
export const exercises: { title: string; text: string }[] = [];
