import type { SiteData } from '../types';

const github = 'https://github.com/debangshuc';
const particle = 'https://github.com/debangshuc/particle-simulation';
const functionPlotter = 'https://github.com/debangshuc/function-plotter';
const campusCart = 'https://github.com/debangshuc/ecommerce-mini';
const websiteCj = 'https://github.com/debangshuc/website-cj';
const dumbodbPr = 'https://github.com/dolthub/dumbodb/pull/164';

export const site = {
  name: 'Debangshu Chakraborty',
  role: 'Computer Science Engineering undergraduate',
  email: 'chakrabortydebangshu8@gmail.com',
  description:
    'Portfolio of Debangshu Chakraborty, a Computer Science Engineering undergraduate interested in systems, backend, and web development.',
  availability: 'Open to software engineering internships',
  links: {
    github,
    linkedin:
      'https://www.linkedin.com/in/debangshu-chakraborty-4b7714218/',
    source: 'https://github.com/debangshuc/portfolio',
  },
  hero: {
    eyebrow: 'Computer Science Engineering undergraduate',
    focus:
      'I study computer science and spend my time close to the machine: C, algorithms, operating systems, and the parts of the stack most people skip.',
    objective:
      'Looking for software engineering internships across backend, web, and systems, with a foundation in core computer science.',
    meta: {
      focus: 'Systems, low-level computing, algorithms',
      studying: 'B.Tech CSE, Techno India University, 2028',
      status: 'Open to software engineering internships',
    },
  },
  contact: {
    text:
      "I'm looking for software engineering internships where I can work on backend, web, or systems problems. My main interest is systems and low-level software, but I'm open to any SDE role where I can learn and contribute. Email is the best way to reach me.",
  },
  currently: [
    {
      label: 'Building',
      value: 'A low-latency browser engine',
    },
    {
      label: 'Learning',
      value: 'Systems programming and Linux',
    },
    {
      label: 'Reading',
      value: 'Designing Data-Intensive Applications by Martin Kleppmann',
    },
  ],
  skills: [
    {
      group: 'Languages',
      items: [
        {
          name: 'C',
          evidence: { label: 'Particle Simulation', href: particle, external: true },
        },
        {
          name: 'Python',
          evidence: { label: 'CampusCart', href: campusCart, external: true },
        },
        {
          name: 'JavaScript',
          evidence: { label: 'website-cj', href: websiteCj, external: true },
        },
        {
          name: 'TypeScript',
          evidence: { label: 'CampusCart', href: campusCart, external: true },
        },
        {
          name: 'Go',
          evidence: { label: 'DumboDB PR #164', href: dumbodbPr, external: true },
        },
      ],
    },
    {
      group: 'Systems & tooling',
      items: [
        {
          name: 'Linux / WSL2',
          evidence: { label: 'DumboDB PR #164', href: dumbodbPr, external: true },
        },
        {
          name: 'Git & GitHub',
          evidence: { label: 'GitHub profile', href: github, external: true },
        },
        {
          name: 'GCC / MinGW',
          evidence: { label: 'Particle Simulation', href: particle, external: true },
        },
        {
          name: 'Raylib',
          evidence: { label: 'Particle Simulation', href: particle, external: true },
        },
        {
          name: 'CMake',
          evidence: { label: 'Function Plotter', href: functionPlotter, external: true },
        },
      ],
    },
    {
      group: 'Web',
      items: [
        {
          name: 'HTML & CSS',
          evidence: { label: 'CampusCart', href: campusCart, external: true },
        },
        {
          name: 'Next.js',
          evidence: { label: 'CampusCart', href: campusCart, external: true },
        },
        {
          name: 'FastAPI',
          evidence: { label: 'CampusCart', href: campusCart, external: true },
        },
        {
          name: 'Supabase / Postgres',
          evidence: { label: 'CampusCart', href: campusCart, external: true },
        },
      ],
    },
    {
      group: 'Foundations',
      items: [
        {
          name: 'Data structures & algorithms',
          evidence: { label: 'Particle Simulation', href: particle, external: true },
        },
        {
          name: 'Database indexing & query behaviour',
          evidence: { label: 'DumboDB PR #164', href: dumbodbPr, external: true },
        },
      ],
    },
  ],
} satisfies SiteData;
