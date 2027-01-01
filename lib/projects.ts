export type MediaItem = {
  type: "image" | "video" | "audio";
  src: string;
  caption?: string;
  poster?: string; // optional thumbnail for a video item
};

// The three groups on the Projects page.
export type ProjectCategory = "original" | "ai-assisted" | "challenge";

export const CATEGORIES: {
  id: ProjectCategory;
  title: string;
  description: string;
  empty: string;
}[] = [
  {
    id: "original",
    title: "Original projects",
    description: "The idea, the design and the code are mine.",
    empty: "None yet.",
  },
  {
    id: "ai-assisted",
    title: "AI-assisted projects",
    description:
      "Built with an AI coding assistant. I design, review, test and answer for the result, and each case study says what the AI did.",
    empty: "None yet.",
  },
  {
    id: "challenge",
    title: "Real-world challenges",
    description:
      "Hackathons, real engineering tasks, bug fixes in existing codebases and open-source work.",
    empty: "None yet. The first one will be written up here.",
  },
];

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  original: "Original project",
  "ai-assisted": "AI-assisted project",
  challenge: "Real-world challenge",
};

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  status: "Shipped" | "In progress" | "Prototype";
  version?: string;
  tag: string;
  blurb: string;
  image: string; // used as the listing thumbnail
  media?: MediaItem[]; // gallery on the case-study page; falls back to [image]
  role: string;
  background?: string; // "Where it started"
  challenge: string;
  approach: string;
  whatBuilt: string;
  features?: string[]; // shown as a list under "What I built"
  tech: string[];
  result: string;

  // Optional sections. They only appear on the page when you fill them in.
  aiAssistance?: string; // how AI was (or was not) used, in plain words
  learned?: string;
  next?: string;

  github?: string;
  demo?: string;

  // Used for the structured data Google reads on the case-study page
  schema?: { applicationCategory: string; operatingSystem: string };
};

// Add new projects here. The Projects page, the Home page, the case-study
// pages and the sitemap all read from this list.
export const projects: Project[] = [
  {
    slug: "aeon-shield",
    name: "AEON SHIELD",
    category: "original",
    status: "Shipped",
    version: "v1.0.0",
    tag: "Pygame",
    blurb: "A space shooter built from scratch in Pygame.",
    image: "/projects/aeon-shield.jpg",
    media: [{ type: "image", src: "/projects/aeon-shield.jpg" }],
    role: "Design, code, debugging, audio repair and release.",
    challenge:
      "I had no traditional dev environment — every line was written, tested, and debugged on an Android phone through Termux, with no laptop and no game engine to lean on. The hardest part was a text-rendering feature that needed proper Bengali Unicode support: Android's font stack kept breaking conjunct characters, with overflow and color-bleed on top, and it took five full rewrites in a single overnight session to get right. On top of that, the game's 60+ sound assets included several corrupted files that had to be diagnosed and repaired with ffmpeg, and a dynamic alien fleet with scaling meteor spawns still had to run smoothly on limited hardware.",
    approach:
      "I split the game into independent systems from the start — state management (menu, countdown, active play, narrative, game-over), collision detection, animation, and persistence — so each piece could be built and debugged on its own. I treated the font-rendering problem as its own mini-project, iterating through five versions of the renderer until conjuncts, overflow, and color bleed were all resolved. To make up for the missing desktop workflow, I built small custom tools: ffmpeg-based repair scripts for broken audio, JSON-based save/settings persistence, and a proper .gitignore and codebase cleanup pass before the first commit.",
    whatBuilt: "A complete space shooter in Python and Pygame. The main pieces:",
    features: [
      "A full game loop with state management",
      "Custom collision detection with a layered shield-to-hull damage system, and three power-up types",
      "An animated sprite system built on spritesheet frame extraction",
      "An alien fleet with edge-detection behavior and dynamic difficulty scaling",
      "A meteor-spawning system with size-based damage",
      "A full HUD: score, bullet count, health bar and the active power-up",
      "A custom cursor, a scrolling background and thrust particle effects",
      "A menu system (main, pause, settings) with JSON persistence, including saved sound settings",
      "A countdown timer and level progression",
      "Explosion and shockwave animations",
      "A hidden Easter egg sequence, built with the same care as the core game",
    ],
    tech: ["Python", "Pygame", "Termux", "JSON", "ffmpeg"],
    result:
      "AEON SHIELD shipped as v1.0.0, designed, coded, debugged, and polished on an Android phone. It's a working demonstration of systems-level engineering — state machines, a custom rendering pipeline, persistence, and hardware-constrained optimization — built self-taught.",
    next:
      "Fix the bugs that appeared on my laptop, then publish the project on GitHub.",
    // To add later: github: "https://github.com/susmito-d/…", learned: "…", aiAssistance: "…"
    schema: { applicationCategory: "Game", operatingSystem: "Android, Windows, Linux" },
  },
  {
    slug: "portfolio-website",
    name: "Portfolio website",
    category: "ai-assisted",
    status: "Shipped",
    tag: "Next.js · TypeScript",
    blurb: "This site: my projects, a public learning log, and my writing in one place.",
    image: "/projects/portfolio-website.jpg",
    media: [
      { type: "image", src: "/projects/portfolio-website.jpg", caption: "Home page" },
      { type: "image", src: "/projects/portfolio-learning.jpg", caption: "Learning log" },
      { type: "image", src: "/projects/portfolio-dark.jpg", caption: "Dark theme" },
    ],
    role: "Design, structure, plan and content: mine. AI helped me write the code.",
    background:
      "I already had a simple portfolio. I rebuilt it into a site that shows what I build, what I am learning and what I write.",
    challenge:
      "The old site was live and already known to Google, so the rebuild had to keep its addresses and search setup working. It also had to stay honest: the site only says what I have actually done, and anything unfinished is marked as in progress or coming soon.",
    approach:
      "I planned the pages and the content rules first: what each page is for, and what the site will never claim. Then I built it page by page with an AI coding assistant and reviewed each step. The content lives in a few simple data files, so adding a project, an article or a log entry needs no design work.",
    whatBuilt: "A personal and engineering portfolio. The main pieces:",
    features: [
      "Light and dark themes, with light as the default",
      "A case study for each project",
      "A public learning log grouped into phases and the three parts of my plan, with six-monthly checkpoints",
      "A section for links and courses that grows over time, and a list of things I still need to revisit",
      "A writing section with categories, search and an article page with a table of contents",
      "A step-by-step contact form that sends messages to my email",
      "Search setup: sitemap, structured data and an llms.txt file that updates itself",
    ],
    tech: ["Next.js", "React", "TypeScript", "CSS", "Vercel"],
    result:
      "The site is live on Vercel, and it is where I publish my learning log and my writing.",
    aiAssistance:
      "AI helped me write the code. The design, the structure, the plan and the content are mine. The text is in my own words, and I used AI to refine it.",
    next: "Keep the learning log and writing up to date, and add the six-month checkpoint reviews as I reach them.",
    github: "https://github.com/susmito-d/susmito_portfolio",
    demo: "https://susmito-portfolio.vercel.app",
  },
];
