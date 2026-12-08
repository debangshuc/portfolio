import { getCollection, type CollectionEntry } from 'astro:content';
import type { PostSummary, ProjectSummary } from '../types';
import { readingTime } from './reading-time';

type ProjectEntry = CollectionEntry<'projects'>;
type LogEntry = CollectionEntry<'log'>;

export interface ContentNeighbours<T> {
  previous: T | null;
  next: T | null;
}

function compareText(a: string, b: string): number {
  return a.localeCompare(b, 'en');
}

function toProjectSummary(entry: ProjectEntry): ProjectSummary {
  return {
    slug: entry.data.slug,
    title: entry.data.title,
    summary: entry.data.summary,
    status: entry.data.status,
    stack: [...entry.data.stack],
    featured: entry.data.featured,
    updated: entry.data.updated,
    repoUrl: entry.data.repoUrl,
  };
}

function toPostSummary(entry: LogEntry): PostSummary {
  return {
    slug: entry.data.slug,
    title: entry.data.title,
    description: entry.data.description,
    publishedAt: entry.data.publishedAt,
    tags: [...entry.data.tags],
    readingTime: readingTime(entry.body ?? ''),
  };
}

function assertUniqueSlugs<T extends { slug: string }>(items: T[], collection: string): void {
  const seen = new Set<string>();

  for (const item of items) {
    if (seen.has(item.slug)) {
      throw new Error(`Duplicate slug "${item.slug}" in the ${collection} collection`);
    }
    seen.add(item.slug);
  }
}

export async function getVisibleProjects(): Promise<ProjectSummary[]> {
  const entries = await getCollection('projects', ({ data }) => !data.draft);

  const projects = entries
    .slice()
    .sort(
      (a, b) =>
        Number(b.data.featured) - Number(a.data.featured) ||
        a.data.order - b.data.order ||
        (b.data.updated?.getTime() ?? 0) - (a.data.updated?.getTime() ?? 0) ||
        compareText(a.data.slug, b.data.slug),
    )
    .map(toProjectSummary);

  assertUniqueSlugs(projects, 'projects');
  return projects;
}

export async function getVisiblePosts(): Promise<PostSummary[]> {
  const entries = await getCollection('log', ({ data }) => !data.draft);

  const posts = entries
    .map(toPostSummary)
    .sort(
      (a, b) =>
        b.publishedAt.getTime() - a.publishedAt.getTime() || compareText(a.slug, b.slug),
    );

  assertUniqueSlugs(posts, 'log');
  return posts;
}

export async function getHomepageProjects(limit = 3): Promise<ProjectSummary[]> {
  const projects = await getVisibleProjects();
  return limit > 0 ? projects.slice(0, limit) : [];
}

export async function getProjectNeighbours(
  slug: string,
): Promise<ContentNeighbours<ProjectSummary>> {
  const projects = await getVisibleProjects();
  const index = projects.findIndex((project) => project.slug === slug);

  if (index === -1) return { previous: null, next: null };

  return {
    previous: projects[index - 1] ?? null,
    next: projects[index + 1] ?? null,
  };
}

export async function getPostNeighbours(slug: string): Promise<ContentNeighbours<PostSummary>> {
  const posts = await getVisiblePosts();
  const index = posts.findIndex((post) => post.slug === slug);

  if (index === -1) return { previous: null, next: null };

  return {
    previous: posts[index - 1] ?? null,
    next: posts[index + 1] ?? null,
  };
}
