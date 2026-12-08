/**
 * Facts taken from docs/spec/CONTENT_SPEC.md §17 and PRD §11.
 * They are the independent oracle for the content-integrity tests.
 */

export const SITE = {
  origin: "https://debangshuc.github.io",
  base: "/portfolio/",
  name: "Debangshu Chakraborty",
  role: "Computer Science Engineering undergraduate",
  email: "chakrabortydebangshu8@gmail.com",
  github: "https://github.com/debangshuc",
  linkedin:
    "https://www.linkedin.com/in/debangshu-chakraborty-4b7714218/",
} as const;

export const ROUTES = {
  home: "/portfolio/",
  projects: "/portfolio/projects/",
  project: "/portfolio/projects/particle-simulation/",
  log: "/portfolio/log/",
  notFoundFile: "/portfolio/404.html",
  rss: "/portfolio/rss.xml",
  sitemap: "/portfolio/sitemap-index.xml",
  sitemapChild: "/portfolio/sitemap-0.xml",
  robots: "/portfolio/robots.txt",
} as const;

/** Pages that use the shared layout and should satisfy metadata/axe checks. */
export const PAGE_ROUTES = [
  ROUTES.home,
  ROUTES.projects,
  ROUTES.project,
  ROUTES.log,
] as const;

export const ALL_HTML_ROUTES = [...PAGE_ROUTES, ROUTES.notFoundFile] as const;

export const HERO = {
  focus:
    "I study computer science and spend my time close to the machine: C, algorithms, operating systems, and the parts of the stack most people skip.",
  objective:
    "Looking for software engineering internships across backend, web, and systems, with a foundation in core computer science.",
  eyebrow: "Computer Science Engineering undergraduate",
} as const;

export const CURRENTLY = [
  { label: "Building", value: "A low-latency browser engine" },
  { label: "Learning", value: "Systems programming and Linux" },
  {
    label: "Reading",
    value: "Designing Data-Intensive Applications by Martin Kleppmann",
  },
] as const;

export const SKILL_GROUPS = [
  "Languages",
  "Systems & tooling",
  "Web",
  "Foundations",
] as const;

export const FORBIDDEN_SKILL_TERMS = [
  "collision detection",
  "graphics",
  "C++",
  "GDB",
  "Valgrind",
  "PowerShell",
  "Cython",
  "Batchfile",
] as const;

export const PROJECT = {
  title: "Particle Simulation",
  status: "Prototype",
  stack: ["C", "Raylib"],
  repoUrl: "https://github.com/debangshuc/particle-simulation",
  summary:
    "A real-time 2D particle simulation in C and Raylib, built to understand collision detection and impulse-based response.",
  headings: [
    "The problem",
    "Approach and decisions",
    "Implementation notes",
    "What I learned",
    "Next",
  ],
} as const;

export const CONTRIBUTIONS = [
  {
    title: "fix: handle operator filters on collated index fields",
    date: "2026-10-28",
    dateText: "28 Oct 2026",
    url: "https://github.com/dolthub/dumbodb/pull/164",
  },
  {
    title: "fix: allow cloning from backup URLs",
    date: "2026-10-27",
    dateText: "27 Oct 2026",
    url: "https://github.com/dolthub/dumbodb/pull/163",
  },
  {
    title: "fix: require explicit --data-dir",
    date: "2026-10-27",
    dateText: "27 Oct 2026",
    url: "https://github.com/dolthub/dumbodb/pull/162",
  },
  {
    title: "fix: honor ignoreUnknownIndexOptions in createIndexes",
    date: "2026-10-27",
    dateText: "27 Oct 2026",
    url: "https://github.com/dolthub/dumbodb/pull/161",
  },
  {
    title: "Fix .gitignore pattern for dumbodb binary",
    date: "2026-10-23",
    dateText: "23 Oct 2026",
    url: "https://github.com/dolthub/dumbodb/pull/149",
  },
] as const;

export const BANNED_PHRASES = [
  "passionate about",
  "aspiring",
  "on a journey",
  "my journey",
  "dream",
  "obsessed",
  "cutting-edge",
  "innovative",
  "revolutionary",
  "next-generation",
  "world-class",
  "guru",
  "ninja",
  "rockstar",
  "wizard",
  "10x",
  "leverage",
  "synergy",
  "seamless",
  "robust solution",
  "production-grade",
  "coming soon",
  "stay tuned",
  "exciting things ahead",
] as const;

export const SECTION_NUMBERS = ["01", "02", "03", "04", "05"] as const;
export const SECTION_TITLES = [
  "Current work",
  "Technical skills",
  "Open source",
  "About",
  "Contact",
] as const;

export const NOT_FOUND_H1 = "This page doesn't exist.";

export const RESPONSIVE_WIDTHS = [320, 375, 768, 1024, 1440] as const;
