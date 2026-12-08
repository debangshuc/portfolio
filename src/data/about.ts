import type { AboutData } from '../types';

export const about = {
  paragraphs: [
    "I'm a third-year B.Tech Computer Science & Engineering student at Techno India University, graduating in 2028. I'm interested in how software works below the surface: C, memory, and the systems layer. I'm currently working through operating systems and Linux.",
    "I learn by building small projects and then reading enough to explain why they work. I built a particle simulation in C with Raylib to understand collision detection and response, and I've contributed small fixes to DumboDB, a version-controlled document database. I also work with Python and web technologies through course and personal projects.",
    "I'm looking for a software engineering internship where I can contribute across backend, web, or systems work. Systems is my primary interest right now, but I'm open to any SDE role where I can contribute, learn, and improve at writing maintainable code.",
  ],
  facts: [
    { label: 'Education', value: 'B.Tech CSE, Techno India University, 2028' },
    { label: 'Focus', value: 'Systems, low-level computing, algorithms' },
    { label: 'Currently learning', value: 'Systems programming and Linux' },
  ],
} satisfies AboutData;
