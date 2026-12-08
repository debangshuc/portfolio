export type ProjectStatus =
  | 'in-progress'
  | 'prototype'
  | 'paused'
  | 'shipped'
  | 'archived';

export type ContributionType = 'PR' | 'ISSUE' | 'DOCS';
export type ContributionStatus = 'Merged' | 'Open' | 'Closed';
export type CurrentlyLabel = 'Building' | 'Learning' | 'Reading';

export interface ProjectSummary {
  slug: string;
  title: string;
  summary: string;
  status: ProjectStatus;
  stack: string[];
  featured: boolean;
  updated?: Date;
  repoUrl?: string;
}

export interface PostSummary {
  slug: string;
  title: string;
  description: string;
  publishedAt: Date;
  tags: string[];
  readingTime: number;
}

export interface Contribution {
  project: string;
  type: ContributionType;
  title: string;
  url: string;
  date: string;
  status: ContributionStatus;
}

export interface NavItem {
  label: string;
  href: string;
  match?: 'exact' | 'prefix';
  external?: boolean;
}

export interface SkillEvidence {
  label: string;
  href: string;
  external?: boolean;
}

export interface Skill {
  name: string;
  evidence?: SkillEvidence;
}

export interface SkillGroup {
  group: string;
  items: Skill[];
}

export interface CurrentlyItem {
  label: CurrentlyLabel;
  value: string;
  href?: string;
}

export interface AboutFact {
  label: string;
  value: string;
}

export interface AboutData {
  paragraphs: string[];
  facts: AboutFact[];
}

export interface SiteData {
  name: string;
  role: string;
  email: string;
  description: string;
  availability: string;
  links: {
    github: string;
    linkedin: string;
    source?: string;
    resume?: string;
  };
  hero: {
    eyebrow: string;
    focus: string;
    objective: string;
    meta: {
      focus: string;
      studying: string;
      status: string;
    };
  };
  contact: {
    text: string;
  };
  currently: CurrentlyItem[];
  skills: SkillGroup[];
}
