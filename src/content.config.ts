import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const slug = z
  .string()
  .min(1)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use a lowercase kebab-case slug');

const projectSchema = z.object({
  title: z.string().min(1).max(60),
  slug,
  summary: z.string().min(1).max(160),
  status: z.enum(['in-progress', 'prototype', 'paused', 'shipped', 'archived']),
  stack: z.array(z.string().min(1).max(24)).min(1).max(6),
  repoUrl: z.url().optional(),
  repoNote: z.string().max(80).optional(),
  demoUrl: z.url().optional(),
  started: z
    .string()
    .regex(/^\d{4}-(?:0[1-9]|1[0-2])$/, 'Use the YYYY-MM format')
    .optional(),
  updated: z.coerce.date().optional(),
  featured: z.boolean().default(false),
  order: z.number().default(99),
  cover: z.string().optional(),
  coverAlt: z.string().min(1).max(160).optional(),
  draft: z.boolean().default(false),
});

const logSchema = z.object({
  title: z.string().min(1).max(80),
  slug,
  description: z.string().min(1).max(160),
  publishedAt: z.coerce.date(),
  updatedAt: z.coerce.date().optional(),
  tags: z
    .array(
      z
        .string()
        .min(1)
        .max(16)
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase kebab-case tags'),
    )
    .max(3)
    .default([]),
  draft: z.boolean().default(false),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    projectSchema
      .extend({
        cover: image().optional(),
      })
      .refine((data) => !data.cover || Boolean(data.coverAlt), {
        message: 'coverAlt is required when cover is present',
        path: ['coverAlt'],
      }),
});

const log = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/log' }),
  schema: logSchema,
});

export const collections = { projects, log };
