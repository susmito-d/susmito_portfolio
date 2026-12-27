// Everything on the Learning page and the "now" lines across the site.
// Rule for this file: only add what has actually happened.

export const now = {
  phase: "Phase 0 · Foundation and development environment",
  focus: "Docker (basics)",
  // Short version used in the Home hero
  short: "uv Finished. Learning Docker basics.",
};

export type LogEntry = { date: string; label: string; text: string };

// Phases split the log. Each entry belongs to a phase by its date, so entries need no extra field.
// When a new phase starts, add it here with its start date (newest last). The one before it
// becomes "Completed", and you can give it a one-line `summary` of what you finished.
export type Phase = { id: string; title: string; start: string; summary?: string };
export const phases: Phase[] = [
  {
    id: "phase-0",
    title: "Phase 0 · Foundation and development environment",
    start: "2026-12-13",
  },
];

// Newest first.
export const log: LogEntry[] = [
  {
    date: "2026-12-27",
    label: "27 Dec 2026",
    text: "Docker: Explored Docker workflows, Docker Compose, Dockerfiles, and basic YAML. Practiced building and running a Python container, troubleshooting Docker DNS, and debugging application errors. Need more practice with Compose and YAML to understand them better.",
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
    text: "Exploring Ruff: Explored Ruff, an all-in-one Python tool for linting, formatting, and maintaining a consistent coding style through custom configurations.",
  },
  {
    date: "2026-12-24",
    label: "24 Dec 2026",
    text: "uv Basics: Learned the basics of uv and explored its official documentation.",
  },
  {
    date: "2026-12-23",
    label: "23 Dec 2026",
    text: "Git & GitHub Completed: Completed the course, covering Git rebase, pushing code to GitHub, Pull Requests, and open-source workflows. Hands-on open-source contributions still need practice.",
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
  },
  {
    date: "2026-12-19",
    label: "19 Dec 2026",
    text: "Processes and systemd. I understand processes well. I need more work on systemd.",
  },
    {
    date: "2026-12-18",
    label: "18 Dec 2026",
    text: "Today, I learned about standard input/output (I/O) and pipes in Linux, and how to use them to chain commands together.",
  },
  {
    date: "2026-12-17",
    label: "17 Dec 2026",
    text: "Linux users, groups, and permissions. Also completed this portfolio building.",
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
export const resources = [
  { topic: "Linux", title: "Learn Linux on the Command Line (Full 8-Hour Hands-On Course)", note: "The course I followed", url: "https://youtu.be/t8ImptcC0zk" },
  { topic: "Linux", title: "Linux Command Line Cheat Sheet", note: "The cheat sheet I learned from", url: "https://linuxcommandlinesheet.netlify.app/" },
  { topic: "Git", title: "Learn Git – Full Course for Beginners", note: "The course I followed", url: "https://youtu.be/zTjRZNkhiEU" },
  { topic: "Git", title: "Git Official Documentation", note: "The documentation I learned from", url: "https://git-scm.com/docs" },
  { topic: "uv", title: "Python Tutorial: UV - A Faster, All-in-One Package Manager to Replace Pip and Venv", note: "The course I followed", url: "https://youtu.be/AMdG7IjgSPM" },
  { topic: "uv", title: "uv Official Documentation", note: "The documentation I learned from", url: "https://docs.astral.sh/uv/" },
  { topic: "Ruff", title: "Python Tutorial: Ruff - A Fast Linter & Formatter to Replace Multiple Tools and Improve Code Quality", note: "The course I followed", url: "https://youtu.be/828S-DMQog8" },
  { topic: "Ruff", title: "Ruff Official Documentation", note: "The documentation I learned from", url: "https://beta.ruff.rs/docs/" },
  { topic: "Docker", title: "Docker Tutorial for Beginners [FULL COURSE in 3 Hours]", note: "The course I followed", url: "https://youtu.be/3c-iBn73dDE" },
  { topic: "Docker", title: "Docker Tutorial For Beginners - How To Containerize Python Applications", note: "The course I followed", url: "https://youtu.be/bi0cKgmRuiA" },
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
