import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(), url: z.string().url(), tools: z.array(z.string()),
    kind: z.enum(['publication', 'research', 'project', 'side']),
    date: z.string(), when: z.string(), award: z.string().optional(),
    // `summary` is the short text of the Overview; the file's body is the analysis that Learning adds under it.
    summary: z.string(),
  }),
});
const notes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/notes' }),
  schema: z.object({ title: z.string(), date: z.date(), summary: z.string(), tags: z.array(z.string()), draft: z.boolean().default(false) }),
});
export const collections = { projects, notes };
