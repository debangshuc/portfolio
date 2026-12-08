# Content Specification

**Product:** Debangshu Chakraborty portfolio
**Document version:** 1.0
**Status:** Draft for approval
**Date:** 08 December 2026
**Related documents:** [PRD.md](./PRD.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [UI_UX_SPEC.md](./UI_UX_SPEC.md), [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md), [COMPONENT_SPEC.md](./COMPONENT_SPEC.md), [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)

---

## 1. Purpose

This document defines how the site is written: voice, structure, field limits, accuracy rules, templates, and the input required from the owner.

The governing principle is simple: **the site must be true**. A smaller, honest site is stronger than a larger one with invented projects, inflated claims, or borrowed achievements.

---

## 2. Voice and tone

### 2.1 Voice

Plain, precise, first person, and technically literate. The writing should sound like an engineering student explaining their work to a capable peer: specific, calm, and comfortable admitting what is unfinished or unknown.

| Quality | Expression |
| --- | --- |
| Curious | Explains what prompted the work and what was learned |
| Precise | Uses correct technical terms and concrete details |
| Measured | Avoids superlatives, hype, and certainty beyond evidence |
| Honest | States status, constraints, failures, and next steps |
| Concise | Prefers a short sentence over a long one |
| Human | First person, no corporate voice, no third-person self-description |

### 2.2 Tone by context

| Context | Tone |
| --- | --- |
| Hero and About | Direct, factual, modest |
| Project case study | Analytical, decision-focused |
| Log post | Explanatory, curious, willing to show dead ends |
| Contact | Simple and direct, no hard sell |
| Error/empty state | Plain, helpful, no jokes |

### 2.3 Banned language

Do not use:

- "Passionate about", "aspiring", "on a journey", "my journey", "dream", "obsessed".
- "Cutting-edge", "innovative", "revolutionary", "next-generation", "world-class".
- "Expert", "guru", "ninja", "rockstar", "wizard", "10x".
- "Leverage", "synergy", "seamless", "robust solution", "production-grade" unless the claim is true and explained.
- "I am deeply interested in" when a concrete activity would be clearer.
- "Coming soon", "stay tuned", "exciting things ahead".
- "We" when the work is solo.
- Exclamation marks, emoji, rhetorical questions, and clickbait.
- Unmeasured statistics: "99% faster", "10x", "scales to millions", "used by many".
- Claims of professional experience, research, or contribution that do not exist.

### 2.4 Preferred constructions

| Instead of | Write |
| --- | --- |
| "I am passionate about systems programming." | "I'm learning how memory, processes, and syscalls work by writing small C programs." |
| "I built a high-performance web server." | "I wrote a small HTTP server in C to understand blocking I/O and connection lifecycle." |
| "Expert in C." | "C: data structures, memory management exercises, and small systems programs." |
| "This project showcases my skills." | "The interesting part was choosing a ring buffer over a linked list to avoid per-message allocation." |
| "Coming soon." | "In progress. The parser works; error recovery is next." |
| "I have experience with Linux." | "I use Linux daily for coursework and debugging with GDB." |

These are style illustrations, not claims. Publish only what is true.

---

## 3. Language conventions

- **Locale:** British English (`en-GB`). Use *optimise*, *organise*, *behaviour*, *colour*, *centre*, *analyse*, *licence* (noun), *license* (verb), *program* for software, *programme* for a schedule.
- **Name:** Debangshu Chakraborty. Always spelled exactly.
- **Role:** "Computer Science Engineering undergraduate" in formal contexts; "computer science undergraduate" in running copy.
- **Technical names:** Preserve official capitalisation: C, Python, JavaScript, TypeScript, Linux, Git, GitHub, GDB, POSIX, HTTP, TCP, x86-64, ARM64.
- **"open source":** lowercase as an adjective or noun; "Open source" only as a sentence-case section heading.
- **"email":** lowercase, no hyphen.
- **"résumé":** use the accented form in prose; use `resume.pdf` for the file path.
- **Dates in frontmatter:** ISO `YYYY-MM-DD` or `YYYY-MM`.
- **Dates in copy:** `08 Dec 2026`, two-digit day, abbreviated month, four-digit year.
- **Times and units:** Use SI units and explicit units (`ms`, `MiB`, `MB`, `µs`). Do not mix MiB and MB.
- **Numbers:** Spell out one to nine in prose; use numerals for 10 and above, measurements, versions, and code. Use a non-breaking space between a number and its unit where supported.
- **Headings:** Sentence case. No terminal punctuation. No numbering in content headings; the design supplies section indices.
- **Lists:** Parallel structure. Full sentences take full stops; fragments do not.
- **Links:** Descriptive link text. Never "here", "read more", or "click this".
- **Contractions:** Allowed in body copy ("I'm", "it's") for a natural voice. Avoid contractions in formal metadata if the sentence becomes awkward.

---

## 4. Accuracy and claims policy

### 4.1 Non-negotiable rules

1. Every project, contribution, date, metric, and credential must be real and verifiable.
2. Do not invent projects, repositories, screenshots, users, benchmarks, awards, or contributions.
3. Do not imply professional experience, research experience, or maintainer status that does not exist.
4. Do not use proficiency labels or percentages. Skills are listed, not scored.
5. Do not claim a project is "shipped", "complete", or "production-ready" unless it is usable and documented.
6. Do not hide unfinished work behind vague language. Use the status system.
7. Do not publish a benchmark without the hardware, compiler, command, and input size. If those are not recorded, describe the observation qualitatively and say so.
8. Do not present coursework as personal research. Label it as coursework if it is.
9. Do not use another person's work, writing, or screenshots without attribution and permission.
10. Do not include a phone number, home address, or other private data in copy or a résumé unless explicitly intended.

### 4.2 Status definitions

Use these definitions exactly. Status is a factual claim.

| Status | Definition | Use when |
| --- | --- | --- |
| `in-progress` | Actively worked on within the last 30 days; not complete | Default for current builds |
| `prototype` | An end-to-end path works, but the implementation is rough or limited | A working experiment with known gaps |
| `paused` | No active work; resumable | Coursework took priority, or the approach needs rethinking |
| `shipped` | Usable by someone other than the author, documented, and publicly available | A completed, public release |
| `archived` | No longer maintained; kept for reference | Superseded or abandoned work |

If the status is uncertain, choose the more modest option. "In progress" is not a weakness; a false "shipped" is.

### 4.3 Evidence rules

- Link to the repository when it is public. If it is private, say so and offer a walkthrough by email.
- Screenshots must show real output from the project, not a mockup.
- Architecture diagrams must reflect the actual implementation, including its limitations.
- Code excerpts must compile or run as shown, or be clearly labelled as pseudocode.
- Log posts should link to the project or source when relevant.
- If a claim cannot be demonstrated, remove the claim rather than softening it.

---

## 5. Homepage copy contracts

### 5.1 Hero

| Slot | Limit | Guidance |
| --- | --- | --- |
| Eyebrow | 48 characters | Use exactly "Computer Science Engineering undergraduate" |
| Name | Fixed | "Debangshu" / "Chakraborty" |
| Focus statement | ≤180 characters | What you study and what you are learning close to the machine. One or two sentences. |
| Objective | ≤140 characters | Internship goal and long-term foundation. No "dream opportunity" language. |
| Actions | Fixed labels | `View projects`, `Read the log`. Résumé is omitted in v1. |
| Meta: Focus | ≤60 characters | "Systems, low-level computing, algorithms" |
| Meta: Studying | ≤60 characters | "B.Tech CSE, Techno India University, 2028" |
| Meta: Status | ≤60 characters | "Open to software engineering internships" |

**Draft focus statement (requires approval):**

> I study computer science and spend my time close to the machine: C, algorithms, operating systems, and the parts of the stack most people skip.

**Draft objective (requires approval):**

> Looking for software engineering internships across backend, web, and systems, with a foundation in core computer science.

Do not add a third sentence to the hero. If the focus statement needs more space, cut a clause.

### 5.2 Currently

| Field | Limit | Guidance |
| --- | --- | --- |
| Label | Fixed | `Building`, `Learning`, `Reading` |
| Value | ≤90 characters | One concrete item, not a category |
| Link | Optional | Link Building to the project page if it is public |

Examples of shape, not claims:

- Building: `[[TODO: project name]] — [[TODO: one-line status]]`
- Learning: `[[TODO: one specific topic, course, or chapter]]`
- Reading: `[[TODO: book, paper, or course]]`

Rules:

- 2-3 items. Omit Reading if there is nothing real to list.
- No dates, streaks, or progress.
- Update monthly or when the item changes materially.

The supplied v1 values are in §17.3.

### 5.3 Section intros

| Section | Limit | Direction |
| --- | --- | --- |
| Projects | ≤140 characters | "Work I've built or am building, with the decisions behind it." |
| Log | ≤140 characters | "Notes from debugging, building, and working through computer science." |
| Skills | ≤140 characters | "What I use, and where I have used it." |
| Open source | ≤140 characters | "Pull requests, issues, and documentation changes outside my own projects." |
| About | None | Heading only; the prose carries the section |
| Contact | ≤80 words | Direct invitation to email |

No section intro should describe the website itself ("Welcome to my portfolio"). Describe the work.

### 5.4 Contact

**Draft (requires approval):**

> I'm looking for software engineering internships where I can work on backend, web, or systems problems. My main interest is systems and low-level software, but I'm open to any SDE role where I can learn and contribute. Email is the best way to reach me.

Rules:

- 40-80 words.
- Include the email address as visible text.
- List GitHub and LinkedIn. A résumé link is optional and must not render until a PDF exists.
- Do not promise a response time.
- Do not use a form.

### 5.5 Footer

- One-line positioning statement: ≤100 characters.
- Availability: "Open to software engineering internships" or omitted if not true.
- Copyright year is generated at build time.
- No "Designed and developed by" vanity line unless the owner wants it.

---

## 6. Project case studies

### 6.1 Purpose

A project page is not a README. It explains the engineering judgement behind the code:

- What problem was being solved?
- What constraints mattered?
- What approach was chosen, and what was rejected?
- What implementation detail is worth discussing?
- What broke or surprised the author?
- What is the current status?

The repository link is for code. The case study is for thinking.

### 6.2 Length and structure

Target: **250-400 words** of body copy, excluding captions and code.

| Section | Required | Word budget | Purpose |
| --- | --- | --- | --- |
| The problem | Yes | 60-90 | Context, difficulty, constraint |
| Approach and decisions | Yes | 90-140 | Chosen approach, one alternative, trade-off |
| Implementation notes | Yes | 60-100 | One concrete technical detail |
| What I learned | Optional | 40-70 | Surprise, failure, or changed understanding |
| Next | Optional | 40-70 | Current status and next step |

Rules:

- Use these `h2` headings exactly, in this order: `The problem`, `Approach and decisions`, `Implementation notes`, `What I learned`, `Next`.
- Do not add an `h1`; the page title is the `h1`.
- Do not add a "Features" list, "Tech stack" badge wall, or "Installation" section. Stack and repository live in the page header.
- Do not exceed 400 words. A shorter, sharper case study is better than a padded one.
- If a section has nothing substantive to say, omit the optional section rather than filling it with generalities.

### 6.3 Template (copy, then replace placeholders)

```mdx
---
title: "[[TODO: project name]]"
slug: "[[TODO: kebab-case-slug]]"
summary: "[[TODO: one sentence, 80-140 characters, what it does and why it is interesting]]"
status: "in-progress"
stack: ["[[TODO: language]]", "[[TODO: tool]]"]
repoUrl: "[[TODO: only if public]]"
repoNote: "[[TODO: only if private]]"
started: "2026-11"
updated: 2026-12-08
featured: true
order: 1
cover: "[[TODO: relative path, optional]]"
coverAlt: "[[TODO: required if cover exists]]"
draft: false
---

## The problem

[[TODO: 2-3 sentences. What were you trying to make the computer do? Why was it
non-trivial? Which constraint mattered: time, memory, language, hardware, or
coursework scope?]]

## Approach and decisions

[[TODO: 3-5 sentences. What approach did you choose? What else did you consider?
Why did you reject it? Name one trade-off you accepted.]]

## Implementation notes

[[TODO: 2-4 sentences about one concrete mechanism: a data structure, syscall,
memory layout, scheduler, parser, or algorithm. Include a short code excerpt only
if it explains the decision.]]

## What I learned

[[TODO: optional. What surprised you, what broke, or what would you change?]]

## Next

[[TODO: optional. What is the current status and the next milestone?]]
```

### 6.4 Prompts for each section

**The problem**

- What was the input, output, and failure mode?
- Why is the naive approach insufficient?
- What constraint made it interesting?
- Was this coursework, self-directed, or a tool you needed?

**Approach and decisions**

- What is the core approach in one sentence?
- What was the obvious alternative?
- Why did you not use it?
- What did you trade away: simplicity, speed, memory, portability, time?
- What would you change with more time?

**Implementation notes**

- Name one mechanism precisely: ring buffer, hash table, arena allocator, page table, syscall, mutex, parser state machine, dynamic array growth policy.
- Explain why it fits the constraint.
- Include a code excerpt of ≤20 lines if it makes the decision concrete.
- State complexity or memory behaviour if relevant and measured or derivable.

**What I learned**

- What assumption was wrong?
- What failed in testing?
- What would you tell someone starting the same project?

**Next**

- What works today?
- What is deliberately missing?
- What is the next milestone, without promises or dates you cannot meet?

### 6.5 Code excerpt rules

- Maximum 20 lines.
- Must compile or run as shown, or be labelled pseudocode.
- Include a language tag.
- No secrets, no personal paths, no generated files.
- No decorative shell prompts, ASCII banners, or fake terminal output.
- Comments explain *why*, not *what*.
- A code block must not be the only content in a section.

### 6.6 Media rules

- 1-3 figures per case study.
- Prefer one architecture SVG and one real screenshot.
- Screenshots must show real output: terminal, UI, profiler, debugger, or benchmark.
- Do not mock up a terminal window for visual effect.
- SVG diagrams use the site palette, 1.5 px strokes, and 12 px mono labels.
- Captions: `Fig. 01 — What the reader should notice.`
- Alt text describes the content and purpose, not the file name.
- Redact usernames, hostnames, API keys, and absolute home paths.
- No stock photography, AI-generated project images, or decorative screenshots.
- Do not include video or GIFs in v1.

### 6.7 Repository and status copy

| Situation | Copy |
| --- | --- |
| Public repository | Link labelled `Repository ↗` |
| Private repository | `Repository private — walkthrough available on request.` with email link |
| No repository | `Not public` |
| Archived | `Archived` status plus repository link |
| Coursework | Say so explicitly: `Coursework project` in the first sentence of "The problem" if relevant |

Never imply a repository exists when it does not.

---

## 7. Engineering log

### 7.1 Purpose

The log is a record of learning in public. It is not a personal diary, a link blog, or a thought-leadership feed. Posts should be useful to someone working through a similar problem.

### 7.2 Topics that fit

- A bug that took longer than expected, and how it was isolated.
- Implementing a data structure or algorithm and what the implementation revealed.
- C memory management, pointers, undefined behaviour, or debugging with GDB.
- Operating systems and computer architecture reading notes with a concrete experiment.
- Tooling: build systems, profilers, debuggers, version control.
- Coursework reflections that include actual technical content.
- Small benchmarks with a documented method.

### 7.3 Topics that do not fit

- "Why I chose computer science."
- Generic career advice.
- Listicles ("10 tools every developer needs").
- News commentary without original work.
- Tutorials that restate documentation without a personal experiment.
- Opinion pieces with no technical substance.

### 7.4 Structure

Recommended 400-800 words. Minimum 300, maximum 1,200 in v1.

1. **Context** — what were you doing, and what went wrong or was unclear?
2. **Observation** — the specific symptom, output, or question.
3. **Investigation** — what you tried, including dead ends.
4. **Explanation** — what is actually happening, with evidence.
5. **Takeaway** — what you will do differently, or what remains unknown.

Headings are optional. Short posts may use paragraphs only. Use `h2` for major steps, not for every paragraph.

### 7.5 Title rules

- Specific and descriptive: `Why a ring buffer lost one byte`, not `Debugging adventures`.
- No clickbait, no numbers unless part of a series, no all-caps.
- ≤80 characters.
- Avoid "Part 1" unless Part 2 exists or is planned and honest.

### 7.6 Code and evidence

- Code excerpts ≤30 lines.
- Include the compiler, flags, platform, or input when they affect the result.
- Show real output, not invented output.
- If a bug is platform-specific, say so.
- If the investigation is inconclusive, say that. An honest open question is a valid post.

### 7.7 Corrections and updates

- If a post is materially corrected, update `updatedAt` and add a short note at the end: `Updated 08 Dec 2026: corrected the explanation of ...`.
- Do not silently rewrite published conclusions.
- Minor typo fixes do not need a note.

### 7.8 Tags

- Maximum three.
- Lowercase, kebab-case: `c`, `memory`, `algorithms`, `operating-systems`, `debugging`, `architecture`, `tooling`, `coursework`.
- Tags are labels, not links, in v1.

### 7.9 Launch set

The log launches **empty** by decision. No posts are required for v1 and no placeholder posts are allowed.

- Keep `/log/` and `/log/[slug]/` routes, the content schema, RSS, and sitemap generation in place.
- Hide the homepage Log section when the collection is empty.
- Show the honest empty state on `/log/`.
- Publish the first posts when the work produces something worth writing, without changing layout or routing.

When posts are added, the suggested spread is:

1. One debugging or implementation note in C.
2. One algorithms or data-structures note.
3. One operating systems, architecture, or tooling note.

Each must be based on real work.

---

## 8. About

### 8.1 Requirements

- 2-3 short paragraphs, 120-200 words total.
- Factual, first person, concise. No life story, no childhood origin, no inspirational arc.
- State what you study, what you are interested in, what you are learning or building now, how you work, and what you are looking for.
- No portrait in v1.
- No invented university, year, location, or achievement.

### 8.2 Paragraph structure

| Paragraph | Content | Length |
| --- | --- | --- |
| 1 | What and where you study; current stage; the systems focus | 40-70 words |
| 2 | What you are learning or building now; a concrete interest | 40-70 words |
| 3 | How you approach problems; the internship objective | 40-60 words |

### 8.3 Template

```text
[[TODO: I'm a [year] Computer Science Engineering undergraduate at [university].
My main interest is [systems / low-level computing / algorithms], and I'm
currently working through [specific topic or course].]]

[[TODO: I learn best by building small things and then reading enough to explain
why they work. Recently I've been [specific activity: writing a C program,
implementing a data structure, reading a chapter and testing it].]]

[[TODO: I care about understanding the layer below the one I'm working at, and I
prefer code I can debug. I'm looking for a software engineering internship where
I can work on [backend / web / systems / algorithmic] problems.]]
```

### 8.4 Facts list

| Label | Value | Notes |
| --- | --- | --- |
| Education | `[[TODO: degree, university, year]]` | Only after confirmation |
| Focus | `Systems, low-level computing, algorithms` | Consistent with hero |
| Currently learning | `[[TODO: one or two topics]]` | Same as Currently strip if applicable |
| Based in | `[[TODO: city, country]]` | Optional; omit if not wanted |

### 8.5 Tone check

The About section should sound like a person, not a brochure. Read it aloud. If a sentence could appear on any student portfolio, replace it with a specific one.

Bad: "I am a passionate and hardworking computer science student with a strong interest in technology."

Better: "I'm a second-year computer science student. Most of my time goes into C, data structures, and understanding how the operating system supports the code I write."

The second version still requires confirmation of the year and activities.

---

## 9. Skills

### 9.1 Rules

- List only what you can defend in an interview or demonstrate in code.
- Group by domain, not by proficiency.
- Evidence links are optional but strongly preferred: link to the project or post where the skill was used.
- "Currently learning" is separate from "used".
- No percentages, levels, bars, stars, or years of experience.
- No logos or brand colours.
- Do not list a tool used once as a core skill.

### 9.2 Suggested groups

| Group | Examples |
| --- | --- |
| Languages | C, Python, JavaScript, TypeScript, Go |
| Systems & tooling | Linux, Git, GCC/MinGW, Raylib, CMake |
| Web | HTML, CSS, Next.js, FastAPI, Supabase |
| Foundations | Data structures, algorithms, database indexing |

Use only groups that contain real entries. Remove a group rather than padding it.

### 9.3 Evidence format

`C — used in [project name]` with the project name linked.

Evidence should point to work, not to a certificate. A certificate can be mentioned in About or a log post if relevant, but it is not a substitute for evidence.

### 9.4 Currently learning

A separate row with up to four topics, no links. Examples of shape:

- `Operating systems: processes, scheduling, virtual memory`
- `Computer architecture: caches, pipelining`
- `Algorithms: graph traversal, dynamic programming`

Do not list a topic as "currently learning" for more than two quarters without either progressing it or removing it.

---

## 10. Open source

### 10.1 Rules

- Only real contributions: merged or open pull requests, issues, or documentation changes.
- Link directly to the contribution.
- State the type and status accurately.
- Do not describe yourself as an "open source contributor" as a general identity if the list is empty.
- Do not include stars, forks, or repository popularity as a proxy for contribution.
- Do not include contributions made by someone else.

### 10.2 Entry format

```text
[[repository name]]   PR    [[contribution title]]   12 Nov 2026   Merged
```

If the list is empty, the section does not render. No empty-state copy on the homepage.

The verified v1 entries are in §17.7.

---

## 11. Empty states and errors

### 11.1 Projects index, empty

- Label: `IN PROGRESS`
- Title: `No public case studies yet.`
- Body: `The first project is being built and documented.`
- Action: `Read the engineering log →` or `Get in touch →`

Do not say "Coming soon".

### 11.2 Log index, empty

- Label: `NO ENTRIES`
- Title: `No posts yet.`
- Body: `Notes will appear here as projects and coursework produce something worth writing down.`
- Action: `Email me →`

### 11.3 404

- Title: `This page doesn't exist.`
- Body: `The link may be out of date, or the page may have moved.`
- Links: `Home`, `Projects`, `Log`

No jokes, no terminal output, no "lost in cyberspace".

### 11.4 Private repository

`Repository private — walkthrough available on request.` with an email link. Only use if the owner is willing to walk through the code.

---

## 12. Metadata and SEO copy

### 12.1 Titles

| Page | Pattern |
| --- | --- |
| Home | `Debangshu Chakraborty — Computer Science undergraduate` |
| Projects index | `Projects — Debangshu Chakraborty` |
| Project | `<Project name> — Debangshu Chakraborty` |
| Log index | `Engineering log — Debangshu Chakraborty` |
| Log post | `<Post title> — Debangshu Chakraborty` |
| 404 | `Page not found — Debangshu Chakraborty` |

### 12.2 Descriptions

- 120-155 characters.
- One sentence, no cliffhanger.
- Homepage: study stage, systems focus, internship objective.
- Project: the project summary, rewritten if needed to fit.
- Log: the post description.
- Unique per page.

### 12.3 Slugs

- Lowercase kebab-case.
- 2-6 words.
- No dates, no version numbers.
- Stable after publication. If a slug changes, add a redirect note or keep the old file as an alias if the host supports it. GitHub Pages does not support server redirects, so avoid changing published slugs.

### 12.4 Alt text

- Describe what the image shows and why it matters.
- Do not start with "Image of".
- Include relevant labels or values that are visible.
- For decorative images, use an empty alt only if the image adds no information.
- Captions add interpretation; they do not replace alt text.

Example:

- Bad: `screenshot.png`
- Better: `Terminal output showing the server accepting three sequential connections, with latency rising from 2 ms to 11 ms.`

### 12.5 Social preview

- Static image, 1200 × 630.
- Name, role, and a restrained grid detail.
- No project screenshots, no photo, no fake metrics.
- Alt text: `Debangshu Chakraborty — Computer Science undergraduate.`

---

## 13. Content inventory and status

The following table is the authoritative content inventory. Items are marked supplied, proposed, deferred, or pending. Until an item is supplied, use `[[TODO: ...]]` and do not publish.

| ID | Item | Required for | Status |
| --- | --- | --- | --- |
| Q1 | Exact degree title | Hero meta, About, JSON-LD | Supplied: B.Tech in Computer Science & Engineering |
| Q2 | University name | About, JSON-LD | Supplied: Techno India University |
| Q3 | Current year and expected graduation | Hero meta, About | Supplied: 3rd year, 2028 |
| Q4 | Public email address | Contact, footer, metadata | Supplied: chakrabortydebangshu8@gmail.com |
| Q5 | GitHub profile URL | Contact, footer, JSON-LD | Supplied: https://github.com/debangshuc |
| Q6 | Repository name for the site | Base path, deployment | Supplied: `portfolio` |
| Q7 | LinkedIn URL | Contact, footer, JSON-LD | Supplied: https://www.linkedin.com/in/debangshu-chakraborty-4b7714218/ |
| Q8 | Résumé PDF and file size | Hero, contact, footer | Deferred: omitted from v1 |
| Q9 | Project name | Projects, homepage, navigation | Supplied: Particle Simulation |
| Q10 | Project summary (80-140 characters) | Project entry and meta | Supplied; see §17.4 |
| Q11 | Project stack | Project entry and detail | Supplied: C, Raylib |
| Q12 | Project status | Project entry and detail | Supplied: prototype, public |
| Q13 | Repository URL or private-repository decision | Project detail | Supplied: https://github.com/debangshuc/particle-simulation |
| Q14 | Problem, approach, implementation notes, lessons, next step | Project case study | Approved; see §17.11 |
| Q15 | Screenshots and/or architecture diagram | Project detail | Selected: still frame from `preview.gif` + `Collision Detection.png` |
| Q16 | Two or three log post topics, titles, dates, and drafts | Log at launch | Deferred: log launches empty |
| Q17 | Building / Learning / Reading items | Currently | Supplied; see §17.3 |
| Q18 | Defensible skills list and evidence links | Skills | Approved with collision detection removed |
| Q19 | Real open-source contributions, if any | Open source | Supplied: five merged PRs to dolthub/dumbodb |
| Q20 | Reference images A-F | Visual refinement | Supplied and analysed; inspiration only |
| Q21 | Analytics account/site code | Phase 4 | Supplied: GoatCounter site code `debangshu`; update the dashboard link domain at launch |
| Q22 | Custom domain, if any | Post-launch | Subpath confirmed: `github.io/portfolio` |
| Q23 | Confirmation of "Open to software engineering internships" wording | Hero, footer, contact | Assumed from brief; confirm at copy review |
| Q24 | Confirmation of British English | All copy | Assumed; confirm at copy review |

### 13.1 Minimum content for launch

- Hero focus and objective approved.
- One project with frontmatter, a 250-400 word case study, and an accurate status.
- Log: zero posts is valid. Routes, schema, RSS, sitemap, and the empty state must work; the homepage section stays hidden.
- About, 120-200 words.
- Skills with at least two groups, based on the approved list.
- Contact email and profile links.
- Two or three Currently items.
- Open source entries, when verified. Five merged PRs are available.
- No résumé in v1. Do not render a broken or "coming soon" link.

If a required item is missing, the launch date moves. Do not fill gaps with invented content.

---

## 14. Content QA checklist

Run before every deploy that changes content.

### 14.1 Accuracy

- [ ] Every project exists and the status matches reality.
- [ ] Every repository link resolves and is public, or is labelled private.
- [ ] No invented metrics, users, dates, awards, or contributions.
- [ ] No proficiency percentages or levels.
- [ ] Coursework is labelled as coursework.
- [ ] Benchmarks include hardware, compiler, command, and input size, or are phrased qualitatively.
- [ ] No private data in copy or screenshots.
- [ ] No `[[TODO` markers remain.

### 14.2 Structure

- [ ] Project body has the required `h2` sections in order.
- [ ] Project body is 250-400 words excluding code and captions.
- [ ] Log posts, when present, are 300-1,200 words.
- [ ] About is 120-200 words and 2-3 paragraphs.
- [ ] Currently has 2-3 items, each ≤90 characters.
- [ ] Summaries are 1-160 characters.
- [ ] Descriptions are 120-155 characters.
- [ ] Tags are ≤3, lowercase, kebab-case.
- [ ] No `h1` inside body content.

### 14.3 Language

- [ ] British English spelling.
- [ ] Sentence-case headings.
- [ ] No banned words or phrases.
- [ ] No exclamation marks or emoji.
- [ ] No "we" for solo work.
- [ ] Link text is descriptive.
- [ ] Technical names are capitalised correctly.
- [ ] Dates use `08 Dec 2026` format in copy.

### 14.4 Media

- [ ] Screenshots show real output.
- [ ] Alt text is meaningful and not a filename.
- [ ] Captions add context.
- [ ] No sensitive paths, keys, or usernames.
- [ ] Images are compressed and below 250 KB each.
- [ ] Diagrams match the implementation.

### 14.5 Links

- [ ] All internal links resolve under the deployed base path.
- [ ] All external links resolve.
- [ ] External links announce a new tab.
- [ ] RSS and sitemap include the new content.
- [ ] No link points to a draft.

---

## 15. Maintenance cadence

| Content | Cadence | Owner action |
| --- | --- | --- |
| Currently | Monthly, or when focus changes | Edit `site.ts`, review wording, commit |
| Project status | When work starts, pauses, ships, or is archived | Edit frontmatter and the "Next" section |
| Log | When a piece of work produces a useful note | Add a Markdown file |
| Skills | Every 2-3 months | Add or remove items based on real use |
| Open source | When a contribution is made | Add an entry; never before |
| About | Every quarter or after a significant change | Review for accuracy and concision |
| Links (and résumé when added) | Before each application cycle | Check URLs and file size |
| Dependencies | Monthly | Update, build, and re-test |

The site should not accumulate stale claims. A paused project is fine; a project described as "in progress" for a year is not.

---

## 16. Content acceptance criteria

| ID | Criterion | Verification |
| --- | --- | --- |
| CS-AC-01 | Zero fabricated projects, achievements, contributions, metrics, or credentials. | Owner review and evidence check |
| CS-AC-02 | Every project has an accurate status and a real repository link or an explicit private/not-public note. | Content review |
| CS-AC-03 | Project case studies are 250-400 words with the required sections. | Manual count and heading check |
| CS-AC-04 | Log posts, when present, are 300-1,200 words and contain specific technical content. | Manual review |
| CS-AC-05 | About is 120-200 words, factual, and free of life-story framing. | Manual review |
| CS-AC-06 | No banned language remains. | Search for banned terms |
| CS-AC-07 | All copy is British English and sentence case. | Manual review |
| CS-AC-08 | All metadata descriptions are unique and 120-155 characters. | Automated or manual check |
| CS-AC-09 | All images have meaningful alt text and captions where required. | Content audit |
| CS-AC-10 | No `[[TODO` markers remain in published content or site data. | CI content check |
| CS-AC-11 | Open source section is absent when there are no real contributions. | Build with empty array |
| CS-AC-12 | Every link resolves and no link points to a draft. | Link check |
| CS-AC-13 | Supplied identity, project, skills, and contribution facts match their public sources. | Owner review and GitHub verification |

---

## 17. Supplied v1 content

This section records the actual content supplied by the owner and verified from public sources. It is the source to copy into `src/data/` and `src/content/` during implementation. Anything not listed here remains a deliberate deferral or an open question.

### 17.1 Identity and education

| Field | Value |
| --- | --- |
| Name | Debangshu Chakraborty |
| Role | Computer Science Engineering undergraduate |
| Degree | B.Tech in Computer Science & Engineering |
| University | Techno India University |
| Current year | 3rd year |
| Expected graduation | 2028 |
| Availability | Open to software engineering internships |
| Location | Not supplied; omit from the site |

**Hero meta values:**

| Label | Value |
| --- | --- |
| Focus | Systems, low-level computing, algorithms |
| Studying | B.Tech CSE, Techno India University, 2028 |
| Status | Open to software engineering internships |

**About draft (135 words, revised for broader SDE positioning, requires final approval):**

> I'm a third-year B.Tech Computer Science & Engineering student at Techno India University, graduating in 2028. I'm interested in how software works below the surface: C, memory, and the systems layer. I'm currently working through operating systems and Linux.
>
> I learn by building small projects and then reading enough to explain why they work. I built a particle simulation in C with Raylib to understand collision detection and response, and I've contributed small fixes to DumboDB, a version-controlled document database. I also work with Python and web technologies through course and personal projects.
>
> I'm looking for a software engineering internship where I can contribute across backend, web, or systems work. Systems is my primary interest right now, but I'm open to any SDE role where I can contribute, learn, and improve at writing maintainable code.

This is a draft for approval, not a claim beyond the supplied education, project, and contribution facts.

### 17.2 Contact and deployment

| Field | Value |
| --- | --- |
| Email | chakrabortydebangshu8@gmail.com |
| GitHub | https://github.com/debangshuc |
| LinkedIn | https://www.linkedin.com/in/debangshu-chakraborty-4b7714218/ |
| Site repository | `https://github.com/debangshuc/portfolio` (to be created; do not render a Source link until it is public) |
| Production URL | `https://debangshuc.github.io/portfolio/` (planned) |
| Analytics | GoatCounter site code `debangshu`; dashboard at https://debangshu.goatcounter.com/. The dashboard link domain is currently the GitHub profile and should be changed to the portfolio URL at launch. Tracking uses the site code, not the link domain. |
| Domain | GitHub Pages subpath for v1; custom domain later |
| Résumé | Omitted from v1; no link should render |

### 17.3 Currently

| Label | Value | Notes |
| --- | --- | --- |
| Building | A low-latency browser engine | User-supplied. Do not add it as a project entry until it has its own repository and case study. |
| Learning | Systems programming and Linux | User-supplied. Keep this separate from "skills used". |
| Reading | Designing Data-Intensive Applications by Martin Kleppmann | User-supplied. |

All three values are under 90 characters.

### 17.4 Project metadata: Particle Simulation

```yaml
title: "Particle Simulation"
slug: "particle-simulation"
summary: "A real-time 2D particle simulation in C and Raylib, built to understand collision detection and impulse-based response."
status: "prototype"
stack: ["C", "Raylib"]
repoUrl: "https://github.com/debangshuc/particle-simulation"
started: "2026-05"
updated: 2026-05-19
featured: true
order: 1
cover: "../../assets/projects/particle-simulation/preview-frame.webp"
coverAlt: "Screenshot of red particles colliding inside a black simulation window, with an FPS counter in the top-left corner."
draft: false
```

**Verified repository facts:**

| Fact | Value |
| --- | --- |
| Repository | https://github.com/debangshuc/particle-simulation |
| Description | "A Simple Particle Simulation built with Raylib to understand Graphics Logic" |
| Created | 15 May 2026 |
| Last commit | 19 May 2026 |
| Default branch | `main` |
| Licence | MIT |
| Language | C |
| Library | Raylib |
| Status | Prototype, public (owner-supplied) |

**Media:**

Site asset target: `src/assets/projects/particle-simulation/`. Source assets are in the project repository at `https://github.com/debangshuc/particle-simulation/tree/main/assets`.

- `preview.gif` — 900 × 640, 226 frames, 3.2 MB. It shows the simulation running and is the best demonstration, but it is too heavy to ship as-is.
- Use a still frame from `preview.gif` (around frame 100, where particles are dispersed and the FPS counter is visible) as the project cover and screenshot. Export to WebP, crop only if the window chrome is distracting, and keep the real output unaltered.
- `assets/Collision Detection.png` — 134 KB, hand-drawn explanation of the distance test.
- `assets/Collision Response.png` — 187 KB, hand-drawn explanation of the impulse formula.
- `assets/Extras.png` — 178 KB, hand-drawn explanation of gravity, drag, and wall interactions.
- Use one hand-drawn diagram as an engineering-notebook artifact: `Collision Detection.png`, which matches the overlap-correction focus. It must be framed, captioned, and not presented as a polished architecture diagram.
- Do not ship the 3.2 MB GIF. Link to the repository for the animation.

**Suggested figure captions:**

- Fig. 01 — Impulse response: the normal impulse is computed from relative velocity and mass, then applied to both particles.
- Fig. 02 — The simulation running with 100 particles; gravity, wall collisions, and pairwise collisions are active.

### 17.5 Verified implementation facts

These facts come from the repository README and `particle.c`. They are available for the case study but are not a substitute for the owner's explanation of intent.

| Fact | Detail |
| --- | --- |
| Particle count | Fixed array of 100 particles |
| Window | 900 × 600, target 60 FPS |
| Position update | `x += vx`, `y += vy` per update |
| Gravity | `0.17` added to vertical velocity per update |
| Drag | `0.99` multiplier on both velocity components |
| Wall response | Position clamped; velocity component reversed and scaled by `0.8` |
| Collision test | Pairwise circle overlap using squared distance |
| Broad phase | None; every pair is checked, O(n²) |
| Solver loop | 4 position/velocity substeps; 4 collision iterations per substep |
| Overlap correction | 80% correction with 0.01 slop, split between both particles |
| Collision response | Impulse along the collision normal; restitution `0.4`; mass-weighted |
| Mouse interaction | Left button attracts particles with force `0.3` |
| Build | `gcc` with Raylib; separate Linux and Windows/MinGW commands in the README |
| Future ideas in README | Spatial partitioning / uniform grids, continuous collision detection, Verlet/PBD |

Selected focus: **overlap correction**. Other verified angles that may appear briefly:

- The fixed-array, O(n²) design is simple and predictable but limits particle count.
- The substep and iteration counts trade CPU time for more stable stacking and overlap correction.
- Impulse response with restitution produces bouncing; overlap correction prevents sinking.
- Mouse attraction is applied in the same update loop as gravity and drag.

Do not claim a performance result unless it is measured with a documented method. The FPS counter in a screenshot is not a benchmark.

### 17.6 Proposed skills, verified from GitHub

Status: **proposed; owner approval required**. Only include items that can be defended in an interview. Remove anything that feels overstated.

**Repositories reviewed:**

| Repository | Observed languages | Used for |
| --- | --- | --- |
| `particle-simulation` | C | Project entry; C, Raylib, build evidence |
| `function-plotter` | C, C++, CMake | C and CMake evidence |
| `ecommerce-mini` | Python, TypeScript, PLpgSQL, CSS, JavaScript | Python, TypeScript, JavaScript, HTML/CSS, Next.js, FastAPI, Supabase evidence |
| `website-cj` | Python, JavaScript, CSS, HTML, PLpgSQL | Python, JavaScript, HTML/CSS evidence |
| `ml-project` | Python | Python evidence |
| `dumbodb` contributions | Go | Go and database-indexing evidence |
| `hackrit26` | Mixed Python/TypeScript/C/JS | Not used; mixed scope and unclear personal ownership |
| `mLlab` | Empty | Not used |
| `debangshuc` profile repo | None | Not used |

Only repositories with clear personal ownership and relevant evidence are used. Forks are not presented as original projects.

**Languages**

| Skill | Evidence |
| --- | --- |
| C | [particle-simulation](https://github.com/debangshuc/particle-simulation), [function-plotter](https://github.com/debangshuc/function-plotter) |
| Python | [ecommerce-mini](https://github.com/debangshuc/ecommerce-mini), [website-cj](https://github.com/debangshuc/website-cj), [ml-project](https://github.com/debangshuc/ml-project) |
| JavaScript | [ecommerce-mini](https://github.com/debangshuc/ecommerce-mini), [website-cj](https://github.com/debangshuc/website-cj) |
| TypeScript | [ecommerce-mini](https://github.com/debangshuc/ecommerce-mini) |
| Go | Merged PRs to [dolthub/dumbodb](https://github.com/dolthub/dumbodb/pull/164) |

**Systems and tooling**

| Skill | Evidence |
| --- | --- |
| Linux / WSL2 | [DumboDB PR #164](https://github.com/dolthub/dumbodb/pull/164) validation notes reference WSL2 Ubuntu |
| Git and GitHub | Repositories, commits, and merged pull requests |
| GCC / MinGW | Particle Simulation build commands in README |
| Raylib | [particle-simulation](https://github.com/debangshuc/particle-simulation) |
| CMake | [function-plotter](https://github.com/debangshuc/function-plotter) language breakdown |

**Web**

| Skill | Evidence |
| --- | --- |
| HTML and CSS | [ecommerce-mini](https://github.com/debangshuc/ecommerce-mini), [website-cj](https://github.com/debangshuc/website-cj) |
| Next.js | CampusCart README: Next.js App Router frontend |
| FastAPI | CampusCart README: FastAPI backend |
| Supabase / Postgres | CampusCart README: Supabase, Postgres, RLS, SQL schema |

**Foundations**

| Skill | Evidence |
| --- | --- |
| Data structures and algorithms | Particle Simulation collision loop; Function Plotter |
| Database indexing and query behaviour | DumboDB PRs #161, #164 |

**Currently learning:** systems programming, Linux.

**Deliberately not listed:**

- Graphics programming and collision detection — project-specific work, discussed in the Particle Simulation case study, not presented as a general skill.
- C++ — present in the `function-plotter` language breakdown (224 KB), but not confirmed as a skill the owner wants to defend.
- PowerShell, Cython, Batchfile — incidental repo languages; not portfolio skills.
- GDB, Make, Valgrind — no repository evidence.
- Computer architecture and operating systems — interests and current learning, not yet demonstrated as skills.

Do not add a skill merely because a language appears in a repository. The evidence link must support the claim.

### 17.7 Open-source contributions, verified

All five results returned by the GitHub search are authored by `debangshuc`, merged into `dolthub/dumbodb`.

| Project | Type | Title | Merged | URL |
| --- | --- | --- | --- | --- |
| dolthub/dumbodb | PR | fix: handle operator filters on collated index fields | 28 Oct 2026 | https://github.com/dolthub/dumbodb/pull/164 |
| dolthub/dumbodb | PR | fix: allow cloning from backup URLs | 27 Oct 2026 | https://github.com/dolthub/dumbodb/pull/163 |
| dolthub/dumbodb | PR | fix: require explicit --data-dir | 27 Oct 2026 | https://github.com/dolthub/dumbodb/pull/162 |
| dolthub/dumbodb | PR | fix: honor ignoreUnknownIndexOptions in createIndexes | 27 Oct 2026 | https://github.com/dolthub/dumbodb/pull/161 |
| dolthub/dumbodb | PR | Fix .gitignore pattern for dumbodb binary | 23 Oct 2026 | https://github.com/dolthub/dumbodb/pull/149 |

**Section intro direction:**

> Five merged pull requests to DumboDB, a version-controlled document database. They cover collated index filtering, backup-URL cloning, CLI validation, unknown index options, and repository hygiene.

This is factual. Do not describe the owner as a maintainer or core contributor.

### 17.8 Log status

The log launches empty by owner decision.

- No posts, drafts, or placeholder entries at launch.
- `/log/` shows the honest empty state.
- The homepage Log section is hidden.
- Content schema, `/log/[slug]/`, RSS, and sitemap generation remain in place.
- Adding a post later must not require layout changes.
- RSS may be a valid empty feed; do not show an RSS link until at least one post exists.

### 17.9 Résumé status

The résumé is omitted from v1.

- No `resume.pdf` file.
- No résumé link in the hero, contact section, or footer.
- No "coming soon" placeholder.
- Keep the site-data field optional so a PDF can be added later without a layout rewrite.

### 17.10 Case-study questions, answered

| # | Question | Answer |
| --- | --- | --- |
| 1 | Problem and constraint | Built to learn graphics and physics by implementing the simulation loop from scratch. Main constraint: pure C and Raylib, with no engine or physics library. |
| 2 | Approach and alternative | Impulse-based response was chosen over Verlet/PBD because it made bouncing and mass-dependent exchange explicit and easier to reason about in this version. Verlet/PBD remains the alternative. |
| 3 | Implementation focus | Overlap correction: measure penetration, subtract a small slop, scale by 0.8, and split the correction between both particles. |
| 4 | What broke or was learned | Jitter and instability. Four substeps and four collision iterations per frame made the motion more stable. |
| 5 | Next step | Move to a Verlet/PBD solver. The current version remains a learning prototype. |
| 6 | Media | One still frame from `preview.gif` plus the hand-drawn `Collision Detection.png` diagram. |

### 17.11 Case-study copy (approved)

**Approved:** 08 December 2026. **Word count:** 271 words, excluding headings, captions, and code.

```mdx
## The problem

Particle Simulation started as a way to learn graphics and physics by building
the simulation loop from scratch. The constraint was the stack: pure C and
Raylib, with no engine or physics library. The goal was not a general-purpose
engine, but a small system where gravity, collisions, and collision response
could be observed and changed directly.

## Approach and decisions

The first version uses impulse-based collision response rather than Verlet or
position-based dynamics. Impulse response made the bouncing behaviour and
mass-dependent exchange explicit, which was easier to reason about while
learning. Verlet/PBD remains the alternative for a later version. The
implementation uses a fixed array of 100 particles and pairwise collision
checks, which keeps the code direct but limits scaling. Raylib provides the
window, input, timing, and drawing; the physics is implemented directly.

## Implementation notes

Overlap correction handles the case where two circles are already intersecting.
The code measures penetration along the collision normal, subtracts a small
slop, scales the remainder by 0.8, and moves each particle by half the
correction. Without it, overlaps persist and stacking looks wrong. With it, the
solver can separate particles before applying the impulse, so the response
starts from a less entangled state.

## What I learned

Jitter and instability were the main problems. A single pass was not enough, so
the loop runs four substeps and four collision iterations per frame. That costs
CPU time, but the extra work made the motion visibly more stable and showed why
iterative solvers need more than one pass.

## Next

The next step is a Verlet/PBD solver. The current prototype is public and works,
but it is still a learning implementation, not a general physics engine.
```

**Figure plan:**

- **Fig. 01** — `preview-frame.webp`, extracted from `assets/preview.gif` around frame 100. Place after "The problem" or after "Approach and decisions".
  - Caption: `Fig. 01 — The simulation running with 100 particles; gravity, wall collisions, and pairwise collisions are active.`
  - Alt: `Screenshot of red particles colliding inside a black simulation window, with an FPS counter in the top-left corner.`
- **Fig. 02** — `assets/Collision Detection.png`, cropped only if necessary. Place in "Implementation notes".
  - Caption: `Fig. 02 — Overlap along the collision normal: the distance test and penetration depth used by the correction step.`
  - Alt: `Hand-drawn diagram showing two overlapping circles, the distance formula, the collision normal, and the overlap along the radii.`
- Do not use the 3.2 MB GIF on the page. Link to the repository for the animation.

**Editorial notes:**

- Do not add measured performance claims. The screenshot's FPS counter is not a benchmark.
- The case study is approved copy. Edits after publication require a factual correction, not a rewrite of the technical decisions.

### 17.12 Approval status

| Area | Status |
| --- | --- |
| Identity and education | Supplied |
| About | Revised to be broader; final approval pending |
| Contact and deployment | Supplied |
| Currently | Supplied; copy can be used as written |
| Project metadata | Supplied and verified |
| Project case study | Approved in §17.11 |
| Skills | Approved with collision detection removed |
| Open source | Supplied and verified |
| Log | Deferred; empty at launch |
| Résumé | Deferred; omitted |
| Analytics | GoatCounter site code supplied (`debangshu`); update dashboard link domain at launch |
| Reference synthesis | Supplied and documented in the design system |
