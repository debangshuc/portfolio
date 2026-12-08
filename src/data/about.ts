import type { AboutData } from '../types';

export const about = {
  paragraphs: [
    "I'm a Computer Science Engineering student interested in systems programming and low-level software. I like understanding what happens underneath the code: how memory is laid out, how processes are scheduled, and how the operating system supports the programs I write.",
    "I learn best by building small programs, breaking them, and then reading enough to explain why they work. I care about writing code I can understand, test, and debug. My interests sit close to the machine, but I'm still early in that path and open to broader software engineering work as well.",
    "I'm looking for a software engineering internship where I can contribute across backend, web, or systems work, and keep improving as an engineer. Systems is my primary focus, not a narrow limit.",
  ],
  facts: [
    { label: 'Education', value: 'B.Tech Computer Science & Engineering' },
    { label: 'Focus', value: 'Systems programming and low-level software' },
    { label: 'Currently learning', value: 'Operating systems and Linux' },
  ],
} satisfies AboutData;
