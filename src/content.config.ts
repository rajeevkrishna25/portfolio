import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** One line: shown on cards, in search results and link previews. */
      description: z.string().max(160),
      /** Short italic hook on case-study cards. */
      tagline: z.string().optional(),
      /** Kicker label, e.g. "Product analytics". */
      category: z.string(),
      /** Omit when unknown. */
      year: z.number().int().optional(),
      /** Work in progress: shown with an "In progress" badge, no live link needed. */
      wip: z.boolean().default(false),
      /** featured → big case-study card; otherwise → "More work" grid. */
      featured: z.boolean().default(false),
      order: z.number().default(99),
      skills: z.array(z.string()),
      /** Icon name from src/components/ProjectIcon.astro (falls back to the first letter). */
      icon: z.string().optional(),
      /** Optional cover image (put files next to the .md and use a relative path). */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      live: z.url().optional(),
      source: z.url().optional(),
    }),
});

export const collections = { projects };
